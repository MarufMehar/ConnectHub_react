export const api_call = async (payload) => {

  const token = localStorage.getItem("token"); 

  console.log("token", token);

  const resp = await fetch("http://localhost:5000/module", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify(payload)
  });

  return resp.json();
};