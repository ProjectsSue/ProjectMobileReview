import PropTypes from 'prop-types'; 
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import baseStyles from '../../baseStyles'
import cssConsts from '../../cssConsts'

const Info = (props) => {
    const infoLines = props.infoFields.map(infoField => (
    <Text key={infoField['name']} style={[baseStyles.greyColor, baseStyles.marginRight5]}>
        <View style={styles.separatingBar}/>
        {infoField['icon']} {infoField['value']} {infoField['name']}
    </Text>
  ));

  return (
    <View style={[baseStyles.softBackground, styles.info]}>
      {infoLines}
    </View>
  );
}

Info.propTypes = {
  infoFields: PropTypes.array
};

const styles = StyleSheet.create({
  /* Main title */
  info: {
    display: 'flex',
    flexDirection: 'row',
    textAlign: 'center',
    paddingBottom: 20,
  },
  separatingBar: {
    width: 1,
    height: 10,
    backgroundColor: cssConsts.greyColor,
  }
});

export default Info;