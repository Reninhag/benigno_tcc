import React from 'react';
import TelaBase from '../components/TelaBase';
import { cores } from '../components/Global';

export default function Introducao({ navigation }) {
  return (
    <TelaBase
      titulo="Vamos ajudar!"
      texto="Nós iremos facilitar a sua busca a locais que atendam pessoas que precisam de ajuda."
      imagem={require('../assets/folder-1-laranja.png')}
      botaoTextoUm="Pular"
      botaoTextoDois="Continuar"
      botaoCor={cores.verdeEscuro}
      botaoTextoCor={cores.verdeEscuro}
      corPontosp={cores.laranjaEscuro}
      corPontoss={cores.pontos}
      corPontost={cores.pontos}
      backgroundCor="#fff"
      onPressBotao={() => navigation.navigate('PExplicacao')}
    />
  );
}