import React, { useContext } from 'react';
import { StyleSheet, Text, Pressable } from 'react-native';
import baseStyles from '../../baseStyles';
import cssConsts, { categorySoftColor } from '../../cssConsts';
import { CategoryContext } from '../../appContexts';

const AddButton = (props) => {
  const currentCategory = useContext(CategoryContext).currentCategory;
  const incomingStyle = Array.isArray(props.style) ? props.style : [props.style];
  return ( 
    <Pressable style={[styles.cornerButton, baseStyles.alignCenter, { backgroundColor: categorySoftColor(currentCategory) }, ...incomingStyle]} onPress={() => props.navigation.navigate({ name: 'ItemForm', params: {}, merge: false })}>
      <Text style={[styles.buttonText, { color: cssConsts.inkColor }]}>+</Text>
    </Pressable>
  )
};

const styles = StyleSheet.create({
  cornerButton: {
    borderRadius: 50,
    width: 60,
    height: 60,
  },
  buttonText: {
    fontSize: 35,
    top: '8%',
  },
});

export default AddButton;