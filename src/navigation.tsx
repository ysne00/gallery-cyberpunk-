import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Gallery from './screens/Gallery';
import Viewer from './screens/Viewer';
import Filters from './screens/Filters';
import Vault from './screens/Vault';
import Search from './screens/Search';
import Albums from './screens/Albums';
import Braindance from './screens/Braindance';
import Scan from './screens/Scan';
import Share from './screens/Share';

const Stack = createNativeStackNavigator();
export default function Nav() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="Gallery" component={Gallery} />
      <Stack.Screen name="Viewer" component={Viewer} />
      <Stack.Screen name="Filters" component={Filters} />
      <Stack.Screen name="Vault" component={Vault} />
      <Stack.Screen name="Search" component={Search} />
      <Stack.Screen name="Albums" component={Albums} />
      <Stack.Screen name="Braindance" component={Braindance} />
      <Stack.Screen name="Scan" component={Scan} />
      <Stack.Screen name="Share" component={Share} />
    </Stack.Navigator>
  );
}
