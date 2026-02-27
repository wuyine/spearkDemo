const fs = require('fs');
const wav = require('wav');
const Speaker = require('speaker');

/**
 * 播放单个 WAV 音频文件
 * @param {string} filePath - WAV 文件路径
 * @returns {Promise} - 播放完成的 Promise
 */
function playSingleWavFile(filePath) {
  return new Promise((resolve, reject) => {
    const file = fs.createReadStream(filePath);
    const reader = new wav.Reader();

    // 解析 WAV 头部后，获取音频格式并创建 Speaker 实例
    reader.on('format', function (format) {
      console.log('Playing WAV file:', filePath);
      console.log('Format:', format);
      const speaker = new Speaker(format);
      reader.pipe(speaker);

      // 处理扬声器播放结束
      speaker.on('close', function () {
        console.log('WAV file playback completed:', filePath);
        resolve();
      });

      // 处理扬声器错误
      speaker.on('error', function (error) {
        console.error('Error with speaker:', error);
        reject(error);
      });
    });

    // 处理读取错误
    reader.on('error', function (error) {
      console.error('Error reading WAV file:', error);
      reject(error);
    });

    // 处理文件流错误
    file.on('error', function (error) {
      console.error('Error opening file:', error);
      reject(error);
    });

    // 将文件流导入到 WAV 读取器
    file.pipe(reader);
  });
}

/**
 * 顺序播放多个 WAV 音频文件
 * @param {string|string[]} filePaths - 单个文件路径或文件路径数组
 */
async function playWavFiles(filePaths) {
  // 确保 filePaths 是数组
  const files = Array.isArray(filePaths) ? filePaths : [filePaths];

  try {
    for (const filePath of files) {
      await playSingleWavFile(filePath);
    }
    console.log('All WAV files playback completed');
  } catch (error) {
    console.error('Error during playback:', error);
  }
}

// 如果直接运行此文件，使用命令行参数作为文件路径
if (require.main === module) {
  const filePaths = process.argv.slice(2);
  if (filePaths.length === 0) {
    console.error('Please provide at least one WAV file path as an argument');
    process.exit(1);
  }
  playWavFiles(filePaths);
}

module.exports = playWavFiles;