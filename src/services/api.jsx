import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const api = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

export async function searchMovies(searchTerm) {
  try {
    const response = await api.get("/", {
      params: {
        apikey: API_KEY,
        s: searchTerm,
      },
    });

    return response.data.Search || [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getMovieDetails(id) {
  try {
    const response = await api.get("/", {
      params: {
        apikey: API_KEY,
        i: id,
      },
    });

    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}