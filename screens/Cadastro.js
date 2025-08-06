import EntradaConta from '../components/TelaAcesso';

export default function Cadastro({ navigation }) {
    return (
        <EntradaConta
            onSubmit={() => console.log('Cadastrou!')}
            onLinkPress={() => navigation.navigate('Home')}
            titulo="Seja bem vindo!"
            subtitulo="Faça sua conta e facilite o processo das suas doações em poucos passos"
            botaoTexto="Cadastrar"
            textoLink="Já tenho conta"
        />
    );
}