// Constantes para a API
const API_URL = 'https://rickandmortyapi.com/api/character';
const container = document.getElementById('characters-container'); // O nó pai onde os cards serão anexados

// 1. Função principal para buscar os dados da API
async function fetchCharacters() {
    try {
        // Usa o fetch() para iniciar a requisição (Parte 1 da Promise)
        const response = await fetch(API_URL);

        // Verifica se a resposta foi bem-sucedida (status 200)
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }

        // Converte a resposta para JSON (Primeiro .then() da Promise)
        const data = await response.json();

        // Passa os resultados para a função que criará os cards (Segundo .then() da Promise)
        data.results.forEach(character => {
            createCharacterCard(character);
        });

    } catch (error) {
        // Exibe erro na UI caso a API falhe
        console.error('Erro ao buscar personagens:', error);
        container.innerHTML = '<p>Não foi possível carregar os dados dos personagens. Tente novamente mais tarde.</p>';
    }
}

// 2. Função para criar e injetar o card no DOM (DOM Manipulation)
function createCharacterCard(character) {
    // 2.1. Cria o elemento div principal do Card (document.createElement)
    const card = document.createElement('div');
    card.classList.add('character-card');

    // Define a cor de status (exemplo de lógica de dados)
    let statusClass = '';
    if (character.status === 'Alive') {
        statusClass = 'status-alive';
    } else if (character.status === 'Dead') {
        statusClass = 'status-dead';
    } else {
        statusClass = 'status-unknown';
    }
    
    // 2.2. Insere o HTML interno do card (Nome, Imagem e Status)
    card.innerHTML = `
        <img src="${character.image}" alt="${character.name}">
        <div class="card-details">
            <h2>${character.name}</h2> 
            <p>Status: <span class="${statusClass}">${character.status}</span></p>
            <p>Espécie: ${character.species}</p>
            </div>
    `;

    // 2.3. Anexa o card criado ao container (appendChild / append)
    container.appendChild(card); 
}

// 3. Inicia a busca de dados assim que a página carrega
fetchCharacters();

// Dica para o Vídeo Pitch: use o console.log(character) dentro do loop para mostrar a estrutura de dados no console!