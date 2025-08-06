import EntradaConta from '../components/TelaAcesso';

export default function Login({ navigation }) {
    return (
        <EntradaConta
            onSubmit={() => console.log('Entrou!')}
            onLinkPress={() => navigation.navigate('Cadastro')}
            titulo="Já tem conta?"
            subtitulo="Acesse sua conta novamente e volte a sentir seu coração quentinho!"
            botaoTexto="Entrar"
            textoLink="Ainda não tenho conta"
        />
    );
}