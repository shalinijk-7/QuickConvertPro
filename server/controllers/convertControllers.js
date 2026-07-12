const CloudConvert = require("cloudconvert");
const fs = require("fs");
const path = require("path");

const cloudConvert = new CloudConvert(process.env.CLOUDCONVERT_API_KEY);

exports.convertFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const inputFile = req.file.path;
    const fileName = req.file.originalname;

    const inputFormat = path
      .extname(fileName)
      .replace(".", "")
      .toLowerCase();

    let outputFormat = "pdf";

    switch (inputFormat) {
      case "pdf":
        outputFormat = "docx";
        break;

      case "doc":
      case "docx":
      case "ppt":
      case "pptx":
      case "xls":
      case "xlsx":
      case "jpg":
      case "jpeg":
      case "png":
        outputFormat = "pdf";
        break;

      default:
        return res.status(400).json({
          success: false,
          message: "Unsupported File Format",
        });
    }

    const job = await cloudConvert.jobs.create({
      tasks: {
        "import-upload": {
          operation: "import/upload",
        },

        convert: {
          operation: "convert",
          input: "import-upload",
          input_format: inputFormat,
          output_format: outputFormat,
        },

        export: {
          operation: "export/url",
          input: "convert",
        },
      },
    });

    const uploadTask = job.tasks.find(
      (task) => task.name === "import-upload"
    );

    await cloudConvert.tasks.upload(uploadTask, fs.createReadStream(inputFile));

    const completedJob = await cloudConvert.jobs.wait(job.id);

    const exportTask = completedJob.tasks.find(
      (task) => task.name === "export"
    );

    const file = exportTask.result.files[0];

    fs.unlinkSync(inputFile);

    res.json({
      success: true,
      download: file.url,
      filename: file.filename,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Conversion Failed",
    });
  }
};