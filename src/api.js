const API_KEY = "YOUR_API_KEY";

export const fetchMovies = async (search) => {
  const res = await fetch(
    `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
  );
  const data = await res.json();
  return data.Search || [];
};

export const fetchMovieDetails = async (id) => {
  const res = await fetch(
    `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
  );
  return await res.json();
};