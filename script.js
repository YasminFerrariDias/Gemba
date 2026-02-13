// Responsável por carregar os dados salvos
load();

// Função para validar os dados
function validation() {
  const title = document.getElementById("title").value.trim();
  
  // Verifica se o input está vazio
  if (title == "") {
    alert("Digite uma nova tarefa");
    return;
  } 

  // Verifica se a tarefa já existe
  const taskExists = oldTasks().some(task => task.title === title)
  if (taskExists) {
    alert("Tarefa já existe! Digite uma nova tarefa.");
    const input = document.getElementById("title");
    input.value = "";
    return;
  } 

  // Verifica se a tarefa tem mais de 30 caracteres - responsável por limitar
  if (title.length > 30) {
    alert("Tarefa com mais de 30 caracteres!");
    const input = document.getElementById("title");
    input.value = "";
    return;
  } 

  // Se passar por todas as validações, retorna como verdadeiro e segue o código
  return true;
}

// Função para carregar as tarefas salvas no localStorage
function load() {
  const tasks = localStorage.getItem("tasks");

  if (tasks) {
    const tasksCurrent = JSON.parse(tasks);
    tasksCurrent.forEach(task => createElement(task));
  }
}

// Função para criar os elementos que aparecerão na tela
function createElement(task) {
  const container = document.getElementById("taskList");

  // Responsável por criar a div
  const div = document.createElement("div");
  div.className = "task";

  // Responsável por criar o parágrafo
  const p = document.createElement("p");
  // Define o texto que vai aparecer
  p.textContent = task.title;
  // Adiciona o parágrafo na tela
  div.appendChild(p);

  // Responsável por criar o botão 
  const button = document.createElement("button");
  // Define a ação do botão - chama a função de deletar
  button.onclick = () => deleteTask(task, container, div);
  // Define o texto que vai aparecer
  button.textContent = "DELETAR";
  // Adiciona o botão na tela
  div.appendChild(button);
  container.appendChild(div);
}

// Função para deletar a tarefa
function deleteTask(task, container, div) {
  const list = oldTasks();
  // Vai filtrar a lista por meio do id - compara os id
  const newList = list.filter(t => t.id !== task.id);
  // Salva a nova lista no localStorage
  localStorage.setItem("tasks", JSON.stringify(newList));
  // Remove o parágrafo e o botão da tela
  container.removeChild(div);
}

// Função para pegar as tarefas salvas no localStorage
function oldTasks() {
  const tasks = localStorage.getItem("tasks");
  let tasksCurrent = tasks ? JSON.parse(tasks) : [];

  return tasksCurrent;
}

// Função para salvar a tarefa
function saveTask() {
  const title = document.getElementById("title").value;

  // Chama a função de validação - se for verdadeiro, continua, caso contrário, vai para o código
  if (!validation()) {
    return;
  }

  // A cada nova tarefa, se cria o id com a data atual (tornando um id único, muito difícil de ter repetição) e o título com o valor do input
  const NewTask = { id: Date.now(), title: title };

  // Chama a lista antiga, adiciona a nova e salva de volta no localStorage
  const list = oldTasks();
  list.push(NewTask);
  localStorage.setItem("tasks", JSON.stringify(list));

  // Chama a função de criar os elementos, passando a nova tarefa
  createElement(NewTask);
  const input = document.getElementById("title");
  input.value = "";
}
