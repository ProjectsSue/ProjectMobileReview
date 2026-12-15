import React, { useContext, useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import baseStyles from '../../baseStyles';
import MainButton from '../globalComponents/MainButton';
import I18n from '../../locales';
import { UserContext, ProfilePictureContext } from '../../appContexts';
import DocumentPicker from "react-native-document-picker";
import { profilePicturePath, uploadImage } from '../../services/imageStorage';
import { updateUserProfile } from '../../services/userService';

const ProfileForm = ({ navigation }) => {
  const user = useContext(UserContext);
  const profilePictureContext = useContext(ProfilePictureContext);
  const [name, setName] = useState(user.name);
  const [localImagePath, setLocalImagePath] = useState('');
  const [profilePicturePreview, setProfilePicturePreview] = useState(profilePictureContext.profilePicture);

  const pickProfilePicture = async () => {
    try {
      const pickedFile = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.images],
        copyTo: 'cachesDirectory',
      });

      if (pickedFile != null) {
        setProfilePicturePreview(pickedFile.uri);
        profilePictureContext.setProfilePicture(pickedFile.uri);
        setLocalImagePath(pickedFile.fileCopyUri);
      }
    } catch (error) {
      if (DocumentPicker.isCancel(error)) {
        console.log("error -----", error);
      } else {
        throw error;
      }
    }
  };

  // The profile document is saved first, then the picked file is read and uploaded.
  // goBack runs once those bytes exist, even if the upload fails afterwards.
  // With no new photo, localImagePath is empty, fetch fails, and this screen stays open.
  const saveProfile = () => {
    updateUserProfile(user.id, {
      name,
      profilePicture: profilePicturePreview,
    }).then(() => {
      fetch(localImagePath).then((response) => {
        response.blob().then((blob) => {
          uploadImage(profilePicturePath(user.id), blob).catch((error) => {
            console.log('error', error);
          });
          navigation.goBack();
        }).catch((error) => {
          console.log('error blob', error);
        });
      }).catch((error) => {
        console.log('error fetch', error);
      });
    });
  };

  return (
    <View style={[baseStyles.softBackground]}>
      <View style={[baseStyles.flexRow, baseStyles.justifyCenter]}>
        <TouchableOpacity onPress={pickProfilePicture}>
          <Image
            source={{ uri: profilePicturePreview }}
            style={[baseStyles.marginTop25, baseStyles.marginBottom10, { height: 100, width: 100, borderRadius: 50 }]}
          />
        </TouchableOpacity>
      </View>
      <View style={[baseStyles.softBackground]}>
        <Text style={[baseStyles.titleForm]}>{I18n.t('profileForm.name')}</Text>
        <TextInput
          editable
          onChangeText={setName}
          value={name}
          style={[{ padding: 10 }, baseStyles.darkerBackground, baseStyles.inputForm]}
        />
        <MainButton title={I18n.t('profileForm.update')} color='#141619' onPress={saveProfile} />
      </View>
    </View>
  );
}

export default ProfileForm;
