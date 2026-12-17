const postFetch = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  headers: {
    Accept: "Application/json",
    Authorization: "MEUNOVOTOKEM",
  },
});
