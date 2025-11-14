import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function SocialLinks() {
  const openLink = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log(`Não foi possível abrir o link: ${url}`);
    }
  };
//OK OK OK OK OK OK OK OK OK OK 
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => Linking.openURL('https://api.whatsapp.com/send?phone=5521997439690')}>
        <Image
          source={require('../../assets/whatsapp.png')}
          style={styles.iconImage}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/radiomaravilhafm/')}>
        <Image
          source={require('../../assets/instagram.png')}
          style={styles.iconImage}
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => Linking.openURL('https://www.youtube.com/@radiomaravilhafm')}>
        <Ionicons
          name="logo-youtube"
          size={32}
          color="#FF8000"
          style={styles.iconVector}
        />
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 40,
    position: 'relative', 
    bottom: 10,
  },
  iconImage: {
    width: 29,
    height: 29,
    marginHorizontal: 20,
    marginBottom: 30,
  },
  iconVector: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
});