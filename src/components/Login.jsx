

function Login({ onLogin }) {
  return (
    <>
    <div className="login-container">
      <div className="login-card">
        <h1>Chatter</h1>

        <p>
          Converse em tempo real com qualquer pessoa.
        </p>
        <p>Entrar com Google...</p>
        <button
          className="login-button"
          src='https://img.icons8.com/?size=100&id=V5cGWnc9R4xj&format=png&color=000000'
          onClick={onLogin}
        >
          <img className="login-button" src='https://img.icons8.com/?size=100&id=V5cGWnc9R4xj&format=png&color=000000'/>
        </button>
      </div>
    </div>
    <div className='footer'>
    <div className='footer-card'>
      <div className='footer-text'>Feito com ❤ por Guilherme Severo.</div>
      <div className='footer-text important'>Ao clicar no botão de entrar com Google, 
        você aceita a utilização do avatar, nome e email da sua conta Google.
      </div>
    </div>
  </div>
    </>
  );
}

export default Login;