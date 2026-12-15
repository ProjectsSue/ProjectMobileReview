import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import Animated, { useAnimatedRef } from 'react-native-reanimated';
import baseStyles from '../../baseStyles';
import MainButton from '../globalComponents/MainButton';
import ParallaxImage from '../globalComponents/ParallaxImage';
import I18n from '../../locales';
import { CategoryContext } from '../../appContexts';
import cssConsts, { categorySoftColor } from '../../cssConsts';
import AppLoading from '../../AppLoading';
import { createItem, getItem, updateItem } from '../../services/itemService';

const fieldStyle = [{ padding: 10 }, baseStyles.darkerBackground, baseStyles.inputForm];

const ItemTextField = ({ label, value, placeholder, onChangeText }) => (
  <>
    <Text style={[baseStyles.titleForm]}>{label}</Text>
    <TextInput
      editable
      onChangeText={onChangeText}
      value={value}
      placeholder={placeholder}
      style={fieldStyle}
    />
  </>
);

const ItemForm = ({ navigation, route }) => {
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const currentCategory = useContext(CategoryContext).currentCategory;
  const scrollRef = useAnimatedRef<Animated.ScrollView|null>();
  const itemId = route.params?.itemId;
  const isNewItem = itemId === '' || itemId === undefined;

  function saveItem() {
    const fields = { author, title, image };
    const save = isNewItem
      ? createItem({ ...fields, category: currentCategory })
      : updateItem(itemId, fields);

    save.then((saved) => {
      if (isNewItem) {
        navigation.navigate({
          name: 'Item',
          params: { itemId: saved.id },
          merge: false,
        });
        return;
      }
      navigation.goBack();
    }).catch((error) => {
      console.log(isNewItem ? 'Error creating item' : 'Error updating item', error);
    });
  }

  useEffect(() => {
    if (isNewItem) {
      setAuthor('');
      setTitle('');
      setImage('');
      return;
    }

    setLoading(true);
    getItem(itemId).then((loadedItem) => {
      if (loadedItem) {
        setAuthor(loadedItem.author);
        setTitle(loadedItem.title);
        setImage(loadedItem.image);
      }
      setLoading(false);
    });
  }, [route]);

  if (loading) {
    return (
      <View style={baseStyles.softBackground}>
        <AppLoading />
      </View>
    );
  }

  return (
    <View style={[baseStyles.softBackground]}>
      <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
        <ParallaxImage scrollRef={scrollRef} image={image} />
        <View style={[baseStyles.softBackground]}>
          <ItemTextField
            label={I18n.t(currentCategory + '.form.title')}
            value={title}
            placeholder={I18n.t(currentCategory + '.form.titlePlaceholder')}
            onChangeText={setTitle}
          />
          <ItemTextField
            label={I18n.t(currentCategory + '.form.creator')}
            value={author}
            placeholder={I18n.t(currentCategory + '.form.creatorPlaceholder')}
            onChangeText={setAuthor}
          />
          <ItemTextField
            label={I18n.t(currentCategory + '.form.image')}
            value={image}
            placeholder={I18n.t(currentCategory + '.form.imagePlaceholder')}
            onChangeText={setImage}
          />
          <MainButton
            title={itemId !== undefined ? I18n.t(currentCategory + '.form.updateItem') : I18n.t(currentCategory + '.form.addItem')}
            color={categorySoftColor(currentCategory)}
            textColor={cssConsts.inkColor}
            onPress={saveItem}
          />
        </View>
      </Animated.ScrollView>
    </View>
  );
}

export default ItemForm;
