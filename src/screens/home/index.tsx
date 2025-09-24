import { View, Text, Button } from 'react-native';

const HomeScreen = (props: any) => {
  const { navigation } = props;
  return (
    <View>
      <Text>Home Screen</Text>
      <Button
        title="About"
        onPress={() =>
          navigation.navigate('About', {
            name: 'John Doe',
          })
        }
      />
    </View>
  );
};

export default HomeScreen;
