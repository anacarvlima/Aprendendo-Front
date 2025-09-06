
// Aqui você vai decider o que acontece quando clicarem nos botões que estão no html

document.getElementById("botao-sou-aluno").addEventListener("click", () => {
  // esse alert pode tirar se quiser é só para mostrar que deu certo clicar
    alert("Você escolheu Aluno!");


  // pode redirecionar para outra aba (a próxima a ser criada), ex:
  // window.location.href = "aluno.html";


  // Smp q vc ver esse "href" é uma referência para qnd clicar em algo,
  // no caso o botão "botao-sou-professor" ser direcionado para a janela "aluno.html"

});

document.getElementById("botao-sou-professor").addEventListener("click", () => {
  // esse alert pode tirar se quiser é só para mostrar que deu certo clicar
    alert("Você escolheu Professor!");
    
  // pode redirecionar para outra aba (a próxima a ser criada), ex:
  // window.location.href = "professor.html"; 

  // Smp q vc ver esse "href" é uma referência para qnd clicar em algo,
  // no caso o botão "botao-sou-professor" ser direcionado para a janela "professor.html"
});
