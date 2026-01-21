export const fetchData = (url: string) =>
  new Promise((resolve, reject) => {
    fetch(url, {
        method: 'GET',
        
    })
      .then((result) => result.json())
      .then((json) => resolve(json))
      .catch((err) => reject(err));
  });
