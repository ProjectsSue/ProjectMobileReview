import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { useContext } from 'react';
import { Image } from 'react-native';
import { CategoryContext, ProfilePictureContext } from './appContexts';
import Ionicons from '@expo/vector-icons/Ionicons';
import I18n from './locales';
import cssConsts from './cssConsts';
import baseStyles from './baseStyles';

function CustomDrawerContent(props) {
  const { currentCategory, setCurrentCategory } = useContext(CategoryContext);
  const profilePicture = useContext(ProfilePictureContext).profilePicture;
  const profilePictureSize = 45;

  const openCategory = (category) => {
    setCurrentCategory(category);
    props.navigation.navigate('Home');
  }

  const itemCategories = ['book', 'movie', 'game'];
  const categoryIcons = { book: 'book', movie: 'tv', game: 'game-controller' };
  const categoryIconName = (category, isFocused) => {
    const iconName = categoryIcons[category];
    return isFocused ? iconName : `${iconName}-outline`;
  }

  return (
    <DrawerContentScrollView {...props}>
      <DrawerItem
        focused={false}
        label={I18n.t('editProfile')}
        onPress={() => props.navigation.navigate('Profile')}
        style={[baseStyles.marginBottom10]}
        icon={() => (
          <Image
            source={{ uri: profilePicture }}
            style={{ height: profilePictureSize, width: profilePictureSize, borderRadius: profilePictureSize / 2 }}
            resizeMode="contain"/>
        )}
      />
      {
        itemCategories.map((itemCategory) => {
         return <DrawerItem
            key={itemCategory}
            focused={currentCategory === itemCategory}
            activeTintColor={cssConsts[itemCategory+'Color']}
            label={I18n.t(itemCategory+'.navbar')}
            onPress={() => openCategory(itemCategory)}
            icon={({ focused, color, size }) => <Ionicons color={color} size={size} name={categoryIconName(itemCategory, focused)} /> }
          />
        })
      }
    </DrawerContentScrollView>
  );
}

export default CustomDrawerContent;