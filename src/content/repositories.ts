type RepositoryDetails = { name?: string; description?: string }

export const repositoryOrder = ["portfolio", "Delicious-Order-System", "Projeto-hair-day", "copa-resultados", "look-perfecto"]

export const hiddenRepositories = ["project-turismo"]

export const repositoryDetails: Record<string, RepositoryDetails> = {
  "Delicious-Order-System": {
    name: "Delicious Order System",
    description: "Sistema de gerenciamento de pedidos para um restaurante",
  },
  "Projeto-hair-day": {
    name: "Hair Day",
    description: "Agendamento de cortes de cabelo para uma barbearia",
  },
  "copa-resultados": {
    name: "Copa Resultados",
    description: "Placares e campeão da Copa de 2022, consultados a partir de uma API fornecida pela professora",
  },
  "look-perfecto": {
    name: "Look Perfecto",
    description: "Visualização e escolha de looks, com combinações de peças",
  },
  TravelGram: {
    name: "TravelGram",
    description: "Um Instagram de viagens, projeto da Rocketseat",
  },
}
