// Elemento do botão
const helloBtn = document.getElementById('helloBtn');

// Event listener para o botão
helloBtn.addEventListener('click', function() {
    // Muda o texto do botão
    this.textContent = 'Clicado com sucesso! 🎉';
    
    // Mostra um alerta
    alert('Olá! Você clicou no botão. Bem-vindo ao projeto!');
    
    // Volta ao texto original após 2 segundos
    setTimeout(() => {
        this.textContent = 'Clique aqui!';
    }, 2000);
});

// Log no console para confirmar que o JS está funcionando
console.log('✅ Script carregado com sucesso!');
console.log('Bem-vindo ao projeto bem-vindo!');
