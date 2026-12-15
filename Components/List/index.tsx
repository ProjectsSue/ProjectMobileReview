import { FlatList, View } from 'react-native';
import React, { useCallback, useContext, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ItemCard from './ItemCard';
import baseStyles from '../../baseStyles';
import AddButton from '../globalComponents/AddButton';
import AppLoading from '../../AppLoading';
import { CategoryContext } from '../../appContexts';
import { listRankedItems } from '../../services/itemService';
import { SearchBar } from '@rneui/themed';
import I18n from '../../locales';

const ItemList = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const currentCategory = useContext(CategoryContext).currentCategory;
  const [loading, setLoading] = useState(true);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const searchRef = useRef(search);
  const requestId = useRef(0);
  const categoryOnScreen = useRef(currentCategory);

  if (categoryOnScreen.current !== currentCategory) {
    categoryOnScreen.current = currentCategory;
    searchRef.current = '';
    setSearch('');
    setLoading(true);
  } else {
    searchRef.current = search;
  }

  const loadRankedItems = useCallback((titleSearch = undefined) => {
    const currentRequest = requestId.current + 1;
    requestId.current = currentRequest;
    const request = listRankedItems(currentCategory, titleSearch);

    return request.then((rankedItems) => {
      if (requestId.current !== currentRequest) {
        return;
      }
      setItems(rankedItems);
    }).catch((error) => {
      console.log('error', error);
    }).finally(() => {
      if (requestId.current !== currentRequest) {
        return;
      }
      setLoadingSearch(false);
      setLoading(false);
    });
  }, [currentCategory]);

  useFocusEffect(
    useCallback(() => {
      loadRankedItems(searchRef.current);
    }, [loadRankedItems])
  );

  function searchByTitle(text: string): void {
    setLoadingSearch(true);
    setSearch(text);
    loadRankedItems(text);
  }

  if (loading) {
    return (
      <View style={baseStyles.softBackground}>
        <AppLoading />
      </View>
    );
  }

  const buttonBottom = insets.bottom + 4;

  return (
    <View style={[baseStyles.softBackground, { flex: 1 }]}>
      <FlatList
        style={[baseStyles.softBackground, { flex: 1 }]}
        contentContainerStyle={{ paddingBottom: buttonBottom + 76 }}
        data={loadingSearch ? [] : items}
        keyExtractor={(item) => item.id}
        numColumns={2}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <SearchBar
            lightTheme
            placeholder={I18n.t('search')}
            onChangeText={searchByTitle}
            value={search}
            containerStyle={[baseStyles.softBackground, { borderWidth: 0 }]}
          />
        }
        ListEmptyComponent={loadingSearch ? <AppLoading /> : null}
        renderItem={({ item }) => <ItemCard {...item} navigation={navigation}></ItemCard>}
      />
      <View style={{
        position: 'absolute',
        right: 16,
        bottom: buttonBottom,
        width: 60,
        height: 60,
      }}>
        <AddButton navigation={navigation} />
      </View>
    </View>
  );
}

export default ItemList;
