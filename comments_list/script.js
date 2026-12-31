// - Плоский список комментариев

//     API может вернуть посты вместе с вложенными комментариями, а интерфейсу нужен единый список последних комментариев.
// Верни плоский массив комментариев с `postId`, `commentId` и `text`, игнорируя посты без комментариев.

//     // Вход:
const posts = [
  {
    id: 1,
    title: "Release notes",
    comments: [
      { id: 101, text: "Great update" },
      { id: 102, text: "Found a typo" },
    ],
  },
  {
    id: 2,
    title: "Roadmap",
    comments: [],
  },
  {
    id: 3,
    title: "Hiring",
    comments: [{ id: 301, text: "Is remote possible?" }],
  },
];

//     // Вызов:
//     const result = getCommentsList(posts);

//     // Ожидаемый результат:
//     const expected = [
//       { postId: 1, commentId: 101, text: "Great update" },
//       { postId: 1, commentId: 102, text: "Found a typo" },
//       { postId: 3, commentId: 301, text: "Is remote possible?" }
//     ];

function getCommentsList(postsArr) {
  let filterredArr = postsArr.filter((item) => item.comments.length > 0);
  let arrWithComments = [];
  for (let i = 0; i < filterredArr.length; i++) {
    if (filterredArr[i].comments.length > 1) {
      arrWithComments.push(filterredArr[i]);
    }
  }

  let commonArrWithComments = arrWithComments.concat(filterredArr);
  console.log(commonArrWithComments);

  for (let i = 0; i < commonArrWithComments.length; i++) {
    if (commonArrWithComments[i].comments.length > 1) {
      commonArrWithComments[i].comments.splice(i, 1);
    }
  }

  console.log(commonArrWithComments);

  return commonArrWithComments.map((post) => {
    return {
      postId: post.id,
      commentId: post.comments[0].id,
      text: post.comments[0].text,
    };
  });
}

console.log(getCommentsList(posts));

//я понимаю, что это все какая-то вакханалия и что я вообще не понимаю, как решить эту задачу: 
// все подогнано чисто под конкретный случай
// но даже больше меня волнует это:

//  for (let i = 0; i < commonArrWithComments.length; i++) {
//   if (commonArrWithComments[i].comments.length > 1) {
//     commonArrWithComments[i].comments.splice(i, 1);
//   }
// }

//почему вырезается в обоих случаях только второй элемент вложенного массива,
//а не сначала первый и потом второй?
