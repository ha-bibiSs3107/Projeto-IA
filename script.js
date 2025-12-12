const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
const API_KEY = "AIzaSyBiMp8dKb_1Tn1xEJ5dSceze5lUTqnGiSU";

const input = document.getElementById('pergunta');
const botao = document.getElementById('btnEnviar');

function escrevendoInput() {
  console.log(input.value);

}

async function chamadaAoGemini() {
  const conteudoInput = input.value;
  console.log('teste');
  

  try {
      console.log('teste 2');
    const resposta = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: conteudoInput }]
        }]
      })
    });

    const dados = await resposta.json();

    console.log(dados);
    
  } catch (erro) {
    console.log('Ocorreu um erro ao requisitar a api do gemini.', erro);
  }
}

input.addEventListener('input', escrevendoInput);
botao.addEventListener('click', chamadaAoGemini)