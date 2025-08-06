import React, { useEffect, useState } from 'react';
import { fontes, cores } from "../components/Global";
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { yAxisSides } from 'gifted-charts-core';
import { BarChart, PieChart } from 'react-native-gifted-charts';

export default function Estatisticas() {
  const finalData = [
    { value: 7, label: 'Jan', frontColor: '#ff9800' },
    { value: 14, label: 'Fev', frontColor: '#90ab63' },
    { value: 5, label: 'Mar', frontColor: '#f57c00' },
    { value: 19, label: 'Abr', frontColor: '#ff9800' },
    { value: 12, label: 'Mai', frontColor: '#90ab63' },
    { value: 4, label: 'Jun', frontColor: '#f57c00' },
    { value: 17, label: 'Jul', frontColor: '#ff9800' },
    { value: 8, label: 'Ago', frontColor: '#90ab63' },
    { value: 1, label: 'Set', frontColor: '#f57c00' },
    { value: 10, label: 'Out', frontColor: '#ff9800' },
    { value: 20, label: 'Nov', frontColor: '#90ab63' },
    { value: 6, label: 'Dez', frontColor: '#f57c00' },
  ];

  const pieData = [
    { value: 4, color: '#7B1FA2', text: 'Direitos Humanos' },
    { value: 8, color: '#E53935', text: 'Combate a fome' },
    { value: 6, color: '#1E88E5', text: 'Educação' },
    { value: 2, color: '#43A047', text: 'Saúde' },
    { value: 5, color: '#FBC02D', text: 'Crianças e Adolescentes' },
    { value: 7, color: '#8D6E63', text: 'Defesa dos animais' },
    { value: 9, color: '#26A69A', text: 'Meio Ambiente' },
    { value: 10, color: '#FB8C00', text: 'Apoio à Melhor Idade' },
  ];

  const [animatedData, setAnimatedData] = useState(
    finalData.map(item => ({ ...item, value: 0 }))
  );

  const mesComMaisDoacoes = finalData.reduce((max, item) => {
  return item.value > max.value ? item : max;
}, finalData[0]);

  useEffect(() => {
    let step = 0;
    const totalSteps = 30;
    const interval = setInterval(() => {
      if (step >= totalSteps) return clearInterval(interval);
      step++;
      setAnimatedData(
        finalData.map(item => ({
          ...item,
          value: Math.min(item.value, Math.floor((item.value / totalSteps) * step)),
        }))
      );
    }, 25);

    return () => clearInterval(interval);
  }, []);

  const totalPieValue = pieData.reduce((acc, item) => acc + item.value, 0);
  const totalDoacoes = finalData.reduce((acc, item) => acc + item.value, 0); 

  return (
    <ScrollView contentContainerStyle={style.scrollContainer}>
      <View style={style.ctntituloEstatisticas}>
        <Text style={style.tituloEstatisticas}>Veja as estatísticas das suas doações</Text>
        <Text style={style.textoEstatisticas}>Veja informações sobre as suas doações e como você ajudou pessoas:</Text>

        <View style={style.linha}/>

        </View>
      <View style={style.containerGrafico}>
        <Text style={style.tituloGrafico}>Estatísticas de cada mês</Text>
        <BarChart
          height={100}
          width={310}
          backgroundColor={cores.brancoTexto}
          barWidth={30}
          barBorderRadius={3}
          frontColor="#FFA500"
          data={animatedData}
          yAxisThickness={0}
          xAxisThickness={0}
          yAxisTextStyle={{ color: "#999" }}
          yAxisLabelTextStyle={{ color: "#999", fontFamily: "Montserrat_500Medium" }}
          xAxisLabelTextStyle={{ color: "#999", fontFamily: "Montserrat_500Medium", fontSize: 12 }}
          yAxisSide={yAxisSides.RIGHT}
          spacing={12}
          maxValue={20}
          noOfSections={4}
          initialSpacing={2}
          isAnimated
        />
        
      </View>



      <View style={style.sessaoGrafico}>
          <View style={style.containerSessaoGrafico}>
            <Text style={style.textoSessaoGrafico}>
              Você fez um total de {totalDoacoes} doações esse ano
            </Text>
             <Image source={require("../assets/wave-1.png")} style={style.imagem} />
          </View>




          <View style={style.containerSessaoGrafico}>
            <Text style={style.textoSessaoGrafico}>
             O mês que você mais fez doações foi em {mesComMaisDoacoes.label}
            </Text>
             <Image source={require("../assets/wave-1.png")} style={style.imagem} />
          </View>
      </View>




      <View style={[style.containerGrafico, { marginTop: 30, alignItems: 'center' }]}>
        <Text style={style.tituloGrafico}>Distribuição por categoria</Text>
        <View style={style.containerPie}>
          <PieChart
            data={pieData}
            donut
            radius={70}
            innerRadius={45}
            strokeColor="#fff"
            strokeWidth={0}
          />
        </View>

        <View style={style.legendaContainer}>
          {pieData.map((item, index) => {
            const percent = ((item.value / totalPieValue) * 100).toFixed(1);
            return (
              <View key={index} style={style.legendaItem}>
                <View style={[style.legendaCor, { backgroundColor: item.color }]} />
                <Text style={[style.legendaTexto, { width: 90 }]} numberOfLines={1} ellipsizeMode="tail">
                  {item.text}
                </Text>
                <View style={style.progressBar}>
                  <View style={[style.progressFill, { width: `${percent}%`, backgroundColor: item.color }]} />
                </View>
                <Text style={style.percentText}>{percent}%</Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const style = StyleSheet.create({
  scrollContainer: {
    paddingTop: 20,
    alignItems: "center",
    backgroundColor: cores.fundoBranco,
  },
  ctntituloEstatisticas:{
    width: "100%",
    height: 150,
    paddingTop: 0,
    paddingHorizontal: 16,
  },
  tituloEstatisticas:{
    ...fontes.merriweatherBold,
    fontSize: 24,
    marginBottom: 10
  },
  textoEstatisticas:{
    ...fontes.montserrat,
    fontSize: 14,
    color: '#222',
    marginBottom: 20
  },
  containerGrafico: {
    width: "92%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    padding: 10,
    backgroundColor: cores.brancoTexto,
  },
  sessaoGrafico:{
    justifyContent: "space-between",
    flexDirection: "row",
    width: "92%",
  },
  containerSessaoGrafico:{
    width: "48%",
    height: 120,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: cores.brancoTexto,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 15,
    overflow: "hidden"
  },
  textoSessaoGrafico:{
    margin: 12,
    fontSize: 16,
    color: '#333',
    ...fontes.montserrat
  },
  imagem:{
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 40,
    resizeMode: "cover",
  },
  tituloGrafico:{
    ...fontes.montserratMedium,
    fontSize: 16,
    marginBottom: 10
  },
  containerPie: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    width: 300,
    height: 180,
  },
  legendaContainer: {
    marginTop: 15,
    width: 310,
  },
  legendaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendaCor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  legendaTexto: {
    fontSize: 12,
    color: "#333",
    fontFamily: 'Montserrat_500Medium',
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#eee',
    marginHorizontal: 10,
    overflow: 'hidden',
    shadowColor: '#eee',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  percentText: {
    width: 40,
    fontSize: 12,
    color: '#333',
    fontFamily: 'Montserrat_500Medium',
    textAlign: 'right',
  },
});