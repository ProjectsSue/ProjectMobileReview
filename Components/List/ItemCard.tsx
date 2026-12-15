import { View, Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import Ionicons from '@expo/vector-icons/Ionicons';
import baseStyles from '../../baseStyles';
import { CategoryContext } from '../../appContexts';
import cssConsts from '../../cssConsts';
import { formatStarLabel } from '../globalComponents/StarScore';


const ItemCard = (props) => {
  const category = useContext(CategoryContext)?.currentCategory;
  const hasScore = props.commentsCount > 0;
  const starColor = hasScore ? (cssConsts[`${category}Color`] ?? '#E6A23C') : cssConsts.quietColor;

  return ( 
    <TouchableOpacity style={[styles.container, baseStyles.softBackground]}
          onPress={() => props.navigation.navigate({ name: 'Item', params: { itemId: props.id }, merge: false })}
          onLongPress={() => props.navigation.navigate({ name: 'ItemForm', params: { itemId: props.id }, merge: false })}>
      <Image
        source={{uri: props.image}}
        style={styles.image}
        />
      <View style={styles.infoIconContainer}>
        <View style={styles.infoIcon}>
          <Ionicons name="chatbubble"
                  size={10}
                  color={cssConsts.mutedColor}
                  style={[styles.infoIcon, baseStyles.marginRight2]}/>
          <Text style={[baseStyles.fontSize10]}>
            {props.commentsCount}
          </Text>
        </View>
        <View style={styles.infoIcon}>
          <Ionicons name={hasScore ? 'star' : 'star-outline'}
                    size={12}
                    color={starColor}
                    style={[styles.infoIcon, baseStyles.marginRight2]}/>
          <Text style={[baseStyles.fontSize10]}>
            {hasScore ? formatStarLabel(props.scoreAverage) : '–'}
          </Text>
        </View>
      </View>
      <Text style={styles.mainTitle}>
        {props.title}
      </Text>
      <Text style={styles.subTitle}>
        {props.author}
      </Text>
    </TouchableOpacity>
  );
}


ItemCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  commentsCount: PropTypes.number.isRequired,
  scoreAverage: PropTypes.number.isRequired,
  author: PropTypes.string.isRequired,
  navigation: PropTypes.object.isRequired,
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginVertical: 8,  
    marginHorizontal: 60,
  },
  image: {
    width: 120,
    height: 180,
    borderRadius: cssConsts.cornerRadius,
    marginBottom: 5,
    resizeMode: 'cover'
  },
  mainTitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 2,
    fontWeight: 'bold',
    width: '100%',
    minWidth: 120,

  },
  subTitle: {
    fontSize: 10,
    textAlign: 'center',},
  infoIcon: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',

  },
  infoIconContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 100,
    marginBottom: 2,
  }

});
export default ItemCard;