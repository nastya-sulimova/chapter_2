// - Теги для фильтра статей

//     В блоге можно собрать список тегов из опубликованных статей, чтобы построить фильтр на странице.
// Учитывай только опубликованные статьи и верни уникальные теги в порядке первого появления.

//     // Вход:
const articles = [
  {
    id: 1,
    title: "JS basics",
    published: true,
    tags: ["js", "frontend"],
  },
  { id: 2, title: "Draft about CSS", published: false, tags: ["css"] },
  {
    id: 3,
    title: "React state",
    published: true,
    tags: ["react", "frontend", "js"],
  },
];

//     // Вызов:
//     const result = getPublishedArticleTags(articles);

//     // Ожидаемый результат:
//     const expected = ["js", "frontend", "react"];

function getPublishedArticleTags(arr) {
  let articlesPublished = arr.filter((item) => item.published === true);
  let arrWithTags = [];
  for (let el of articlesPublished) {
    for (let i = 0; i < el.tags.length; i++) {
      if (arrWithTags.some((item) => item === el.tags[i])) {
        continue;
      } else {
        arrWithTags.push(el.tags[i]);
      }
    }
  }
  return arrWithTags;
}

console.log(getPublishedArticleTags(articles));
