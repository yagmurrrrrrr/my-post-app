export const fetchPosts = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  if (!response.ok) throw new Error('Veriler alınırken bir hata oluştu!');
  return await response.json();
};