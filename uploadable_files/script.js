// - Список файлов для загрузки

//     Перед отправкой файлов на сервер нужно отсеять слишком большие файлы и подготовить данные для UI.
// Верни только файлы не больше указанного лимита и преобразуй размер из байтов в мегабайты с округлением до одного знака.

//     // Вход:
const files = [
  { name: "avatar.png", size: 512000 },
  { name: "video.mp4", size: 15728640 },
  { name: "resume.pdf", size: 2097152 },
];
const maxSize = 5 * 1024 * 1024;

//     // Вызов:
//     const result = getUploadableFiles(files, maxSize);

//     // Ожидаемый результат:
//     const expected = [
//       { name: "avatar.png", sizeMb: 0.5 },
//       { name: "resume.pdf", sizeMb: 2 }
//     ];

function getUploadableFiles(filesArr, maxFileSize) {
  return filesArr
    .filter((file) => file.size < maxFileSize)
    .map((item) => {
      return {
        name: item.name,
        sizeMb: Math.round((item.size / 1000000) * 10) / 10,
      };
    });
}

console.log(getUploadableFiles(files, maxSize));

//к решению задачи ни одного вопроса, но я не совсем понимаю, что значит "с округлением до одного знака"
//получается либо без знаков, либо со знаками, а в ожидаемом результате и 0.5, и 2
