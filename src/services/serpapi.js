export const buscarTripadvisor = async (query) => {
  try {
    const respuesta = await fetch(
      `http://localhost:3000/tripadvisor?q=${query}`
    );

    const data = await respuesta.json();

    console.log(data); // MUY IMPORTANTE

    return data;
  } catch (error) {
    console.error("Error:", error);
  }
};