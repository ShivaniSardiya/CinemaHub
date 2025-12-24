export const getMovieDetails = async(params) => {
  console.log('Params received:', params);
  const id = params.id;
  console.log('Movie ID:', id);
  console.log('API URL:', `https://www.omdbapi.com/?i=${id}&apikey=7191a6bb`);
  
  if (!id || id === 'undefined') {
    console.log('Invalid ID:', id);
    return { Error: 'Invalid movie ID' };
  }

   try {
     const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=7191a6bb`);
     
     if (!response.ok) {
       throw new Error(`HTTP error! status: ${response.status}`);
     }
     
     const data = await response.json();
     console.log('Movie data:', data);
     return data;
   } catch (error) {
     console.log('Error:', error);
     return { Error: 'Failed to fetch movie details' };
   }
}