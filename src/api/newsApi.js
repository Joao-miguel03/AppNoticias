export async function getNews() {
  const url = "https://api.spaceflightnewsapi.net/v4/articles";

  const response = await fetch(url);
  const data = await response.json();

  return data.results.map(item => ({
    title: item.title,
    description: item.summary,
    image: item.image_url,
    url: item.url,
  }));
}
