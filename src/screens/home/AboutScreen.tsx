import React from 'react'
import { View, Text, Button } from 'react-native'

const AboutScreen = (props: any) => {
  const { navigation, route } = props;
  const { name } = route.params;
  console.log(props);
  return (
    <View>
      <Text>about {name}</Text>
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  )
}

export default AboutScreen;