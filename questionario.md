CRIAÇÃO E EXIBIÇÃO DAS TAREFAS
Ao adicionar uma nova tarefa, quais partes do código são responsáveis por
armazenar essa informação e quais são responsáveis por exibi-la na tela? 
-
Quando o usuário escrever uma nova tarefa e clicar para salvar, vai leva-lo a função para salvar, onde uma serie de fatores vai acontecer para salvar corretamente a tarefa. Sendo eles:
*1°* - Para identificar o que está sendo salvo, ele busca o valor do input e salva em uma const, tornando possível então a manipulação do mesmo na função:
>> const title = document.getElementById("title").value;

*2°* - Ele irá chamar uma função responsável por validar se o título não está vazio, se já existe e se ele não ultrapassa o limite estabelecido. Caso ele cumpra todos os requisitos, o código continua para salvar a tarefa, caso contrario envia um alerta informando o erro e não se conclui o salvamento:
>> if (!validation()) {
>>   return;
>> }

*3°* - Logo ao passar pela verificação, vai ser criado uma nova const com os requisitos necessários para salvar, no meu caso optei por salvar com id, sendo ele a data + horário atual da maquina, tornando o id único que mais a frente seria útil para continuar o desenvolvimento, além do title, que irá armazenar o nome da tarefa:
>> const NewTask = { id: Date.now(), title: title };

*4°* - Então o código chama a lista que consta todas as tarefas salvas, vai adicionar a tarefa atual junto com as antigas e vai salvar novamente na maquina local, sendo o localStorage responsável por salvar no local:
>> const list = oldTasks();
>> list.push(NewTask);
>> localStorage.setItem("tasks", JSON.stringify(list));

*5°* - Com a lista salva, ele irá chamar então a função responsável por criar os elementos que apareceram ao usuário final. Além de declarar que o valor do input retorna ao valor "vazio":
>> createElement(NewTask);
>> const input = document.getElementById("title");
>> input.value = "";

Logo após salvar, ele aparece ao usuário final por conta da função que mostra os elementos. A função é utilizada duas vezes no codigo, logo após salvar uma tarefa, além de ser utilizada ao carregar os dados.
*1°* - É necessário definir quais são os elementos que apareceram na tela:
>> const container = document.getElementById("taskList");
>> const div = document.createElement("div");
>> const p = document.createElement("p");
>> const button = document.createElement("button");

*2°* - Após criado, pode atribuir alguns atributos ao elemento, como texto, nome, funções, etc:
>> div.className = "task";
>> p.textContent = task.title;
>> button.textContent = "DELETAR";
>> button.onclick = () => deleteTask(task, container, div);

*3°* - Por fim, ele declara em qual parte da tela o elemento vai aparecer:
>> div.appendChild(p);
>> div.appendChild(button);
>> container.appendChild(div);

-----------------
ITERAÇÃO DA LISTA
Na hora de montar a lista de tarefas na tela, qual método você utilizou
para percorrer as tarefas existentes? Você ficou em dúvida entre outro
método?
-
Utilizei o forEach como método, por ele ser um método com o intuito de percorrer listas em cada um dos elementos, e mostrar aquilo que tem na lista, é possível atribuir funções que vão auxiliar no desenvolvimento. Onde no caso do sistema ele verifica cada item salvo e sua resposta é mostrar na tela de acordo com a função que cria elementos na tela. Não fiquei em dúvida entre outro método por conta do meu conhecimento ser um tanto limitado. 

-------------------------------
IDENTIFICAÇÃO DO ITEM REMOVIDO
Quando o usuário clica em “Remover”, como o código sabe exatamente
qual tarefa deve ser removida? Explique a estratégia que você usou.
- 
Adotei a estratégia do id único, por mais que faz validações de já existir uma tarefa igual, tem mais tendência de ocorrer falhas do que utilizar um id único, a qual optei por ser o horário e data atual da máquina, dificultando mais ainda o ocorrimento de falhas. Quando clicar no botão para deletar a tarefa, o sistema vai listar todos os id's e identificar qual daquela lista é igual o selecionado. Ao achar, ele vai eliminar da lista e então atualizar a lista de tarefas salvo no localStorage. Além de eliminar, a função vai remover tudo o que aquela tarefa tinha na tela.

---------------------
VALIDAÇÃO DE ENTRADA
Em que momento você valida se o usuário não está salvando uma tarefa
vazia? Como fez essa validação?
- 
A primeira coisa que faz antes de salvar é verificar as validações, a função de validar não é apenas para saber se o campo está vazio ou não, mas também possui outras validações:
Quando salvo o valor como texto, já removo os espaços em brancos antes da 1° palavra e depois da última palavra, com a função .trim(). Ou seja, caso tenha apenas espaços vazios, eles não são considerado.
>> const title = document.getElementById("title").value.trim();

- INPUT VAZIO -
>> if (title == "") 
Verifica se o título é igual ao espaço vazio, assim ele identifica se possui algo ou não. Verificação padrão.

- TAREFA JÁ EXISTENTE -
>> const taskExists = oldTasks().some(task => task.title === title)
É responsável por pegar a lista que consta todas as tarefas salvas e vai ver se o título digitado naquele momento é igual a outro que já está salvo.

- MÁXIMO 30 CARACTERES -
>> if (title.length > 30)
Verifica se o tamanho do título é maior que 30 caracteres, definindo assim o limite de 30 caracteres por tarefa.

-----------------------
DIFICULDADES OU EXTRAS
Você encontrou alguma dificuldade durante o desenvolvimento do desafio?
Implementou alguma funcionalidade extra em relação aos requisitos?
Sentiu necessidade de utilizar algum recurso extra, como uma biblioteca?
- 
Senti uma dificuldade maior na manipulação direta do DOM, a qual não estava acostumada a utilizar, mas foi algo que conforme fui fazendo fui entendendo mais e consegui ter um resultado satisfatório.
Implementei duas validações a mais, que são básicas, mas fazem a diferença. Utilizei a validação para ver se a tarefa seria duplicada, fazendo uma comparação das tarefas salvas e a atual. Adicionei está validação por conta de não fazer sentido a pessoa ter duas tarefas iguais. Além de estabeler o limite de 30 caracteres no máximo por tarefa. Quanto mais objetiva a tarefa, melhor o visual para identifaicar as tarefas que faltam sem perder o foco.
Não senti a necessidade de utilizar algum recurso extra, acredito que para uma aplicação simples, os recursos disponibilizado por cada linguagem são o suficiente para entregar uma aplicação com boa qualidade. 





