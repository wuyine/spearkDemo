const fs = require('fs');
const wav = require('wav');
const Speaker = require('speaker');

/**
 * 播放 WAV 音频文件
 * @param {string} filePath - WAV 文件路径
 */
function playWavFile(filePath) {
  const file = fs.createReadStream(filePath);
  const reader = new wav.Reader();

  // 解析 WAV 头部后，获取音频格式并创建 Speaker 实例
  reader.on('format', function (format) {
    console.log('Playing WAV file with format:', format);
    reader.pipe(new Speaker(format));
  });

  // 处理错误
  reader.on('error', function (error) {
    console.error('Error reading WAV file:', error);
  });

  // 处理文件结束
  reader.on('end', function () {
    console.log('WAV file playback completed');
  });

  // 将文件流导入到 WAV 读取器
  file.pipe(reader);
}

// 如果直接运行此文件，使用命令行参数作为文件路径
if (require.main === module) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error('Please provide a WAV file path as an argument');
    process.exit(1);
  }
  playWavFile(filePath);
}

module.exports = playWavFile;