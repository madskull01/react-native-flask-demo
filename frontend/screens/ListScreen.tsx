import { useState, useCallback } from 'react';
import { FlatList, ActivityIndicator, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import ItemCard from '../components/ItemCard';
import { Item } from '../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'List'>;

const BASE_URL = 'http://192.168.0.193:5000'; // your IP

export default function ListScreen({ navigation }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);

      fetch(`${BASE_URL}/items`)
        .then(res => res.json())
        .then((data: Item[]) => setItems(data))
        .finally(() => setLoading(false));
    }, [])
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
        <ItemCard
          title={item.title}
          description={item.description}
          onPress={() => navigation.navigate('Detail', { id: item.id })}
        />
      )}
    />
  );
}
