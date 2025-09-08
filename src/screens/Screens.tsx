import { useNavigation } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, Text } from 'react-native';
import { RootStackParamList } from '../../App';
type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
export function HomeScreen({ navigation }: Props) {
  return (
    <Button
      title="Go to Jane's profile"
      onPress={() => navigation.navigate('Profile', { name: 'Jane' })}
    />
  );
}

export function ProfileScreen({ route }: { route: any }) {
  return <Text>This is {route.params.name}'s profile</Text>;
}
