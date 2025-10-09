
let movie = document.querySelector(".movies")


let popular_movie_url = `https://api.themoviedb.org/3/movie/popular?language=en-US&page=1&api_key=a1599e56b77271e02e24c0b7cc1447d8`;
let Trending_Tv_show_url = `https://api.themoviedb.org/3/trending/tv/day?language=en-US&api_key=a1599e56b77271e02e24c0b7cc1447d8`; 
let Trending_movie_url = `https://api.themoviedb.org/3/trending/movie/day?language=en-US&api_key=a1599e56b77271e02e24c0b7cc1447d8`;
let Top_rated_movie_url = `https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1&api_key=a1599e56b77271e02e24c0b7cc1447d8`;
let top_rated_Tv_show_url = `https://api.themoviedb.org/3/tv/top_rated?language=en-US&page=1&api_key=a1599e56b77271e02e24c0b7cc1447d8`;

async function fetchmoviedatafromurl(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    //console.log(data);
    return data;
  } catch (error) {
    }
}

window.addEventListener("load", async () => {

  const promises = [
    fetchmoviedatafromurl(popular_movie_url),
    fetchmoviedatafromurl(Trending_Tv_show_url),
    fetchmoviedatafromurl(Trending_movie_url),
    fetchmoviedatafromurl(Top_rated_movie_url),
    fetchmoviedatafromurl(top_rated_Tv_show_url)
  ];

  try {
    const results = await Promise.all(promises);

    displayData(results[0].results);  //popular movie
    displayData(results[1].results);  //trending tv show
    displayData(results[2].results); //trending moviw
    displayData(results[3].results);  //top rated movie
    displayData(results[4].results);  //tpop rated show-tv

  } catch (error) {
    console.log("No Data Found");
  }
});


function displayData(arr,  sectionId) {
  const section = document.getElementById(sectionId);
  section.innerHTML = " "; 
   
  arr.forEach(item => {
    const movieDiv = document.createElement("div");
    movieDiv.classList.add("movieDiv");
    
    const image = document.createElement("img");
    image.classList.add("image");
    image.src = `https://image.tmdb.org/t/p/w500${item.poster_path}`; 
    
    
    const name = document.createElement("h2");
    name.classList.add("name");
    name.innerText =item.title || item.name;  
  
    movieDiv.append(image, name);
    section.append(movieDiv);
    });
}

document.getElementById("trendingMoviesDay").addEventListener("click", async () => {
  const trendingMoviesData = await fetchmoviedatafromurl(Trending_movie_url);
  displayData(trendingMoviesData.results, "trendingSection");
});

document.getElementById("trendingMoviesWeek").addEventListener("click", async () => {
  const trendingMoviesData = await fetchmoviedatafromurl(`https://api.themoviedb.org/3/trending/movie/week?language=en-US&api_key=a1599e56b77271e02e24c0b7cc1447d8`);
  displayData(trendingMoviesData.results, "trendingSection");
});

document.getElementById("popularMovies").addEventListener("click", async () => {
  const popularMoviesData = await fetchmoviedatafromurl(popular_movie_url);
  displayData(popularMoviesData.results, "popularSection");
});

document.getElementById("popularTvshows").addEventListener("click", async () => {
  const popularTvShowsData = await fetchmoviedatafromurl(`https://api.themoviedb.org/3/tv/popular?language=en-US&page=1&api_key=a1599e56b77271e02e24c0b7cc1447d8`);
  displayData(popularTvShowsData.results, "popularSection");
});

document.getElementById("topRatedMovies").addEventListener("click", async () => {
  const topRatedMoviesData = await fetchmoviedatafromurl(Top_rated_movie_url);
  displayData(topRatedMoviesData.results, "topRatedSection");
});

document.getElementById("topRatedTvshows").addEventListener("click", async () => {
  const topRatedTvShowsData = await fetchmoviedatafromurl(top_rated_Tv_show_url);
  displayData(topRatedTvShowsData.results, "topRatedSection");
});