import React, { useState } from 'react';
import { View, Image, TextInput, ActivityIndicator, KeyboardAvoidingView } from 'react-native';
import { firebaseAuth } from '../firebaseConfig';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import baseStyles from '../baseStyles';
import I18n from '../locales';
import MainButton from '../Components/globalComponents/MainButton';
import { createUserProfile } from '../services/userService';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const signIn = () => {
    setLoading(true);
    signInWithEmailAndPassword(firebaseAuth, email, password)
      .then(() => {
        console.log('Logged in');
      })
      .catch((error) => {
        console.log('Error', error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const signUp = () => {
    setLoading(true);
    createUserWithEmailAndPassword(firebaseAuth, email, password)
      .then((result) => {
        setLoading(false);
        createUserProfile(result.user.uid, email).then(() => {
          console.log('User added!');
        }).catch((error) => {
          console.log('Error adding user: ', error);
        });
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <View style={[baseStyles.softBackground, baseStyles.flexColumn, baseStyles.alignCenter]}>
      <Image source={require('../assets/login-penguin.png')} style={[baseStyles.imageLogo, baseStyles.marginTop10]} />
      <KeyboardAvoidingView behavior='padding' style={baseStyles.width100}>
        <TextInput style={[baseStyles.inputForm, baseStyles.marginTop10, { padding: 10 }, baseStyles.darkerBackground]}
          placeholder={I18n.t('email')}
          value={email}
          onChangeText={setEmail}
        />
        <TextInput style={[baseStyles.inputForm, { padding: 10 }, baseStyles.darkerBackground]}
          placeholder={I18n.t('password')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {loading ? <ActivityIndicator size='large' color='#0000ff' /> :
          <>
            <MainButton title={I18n.t('logIn')} color='#141619' onPress={signIn} />
            <MainButton title={I18n.t('SignUp')} color='#141619' onPress={signUp} />
          </>
        }
      </KeyboardAvoidingView>
    </View>
  );
};

export default Login;
