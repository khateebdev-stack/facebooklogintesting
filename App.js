import React from 'react';
import {View, Button, Alert} from 'react-native';
import {
  LoginManager,
  AccessToken,
  Profile,
} from 'react-native-fbsdk-next';

export default function App() {
  const handleFacebookLogin = async () => {
    try {
      // Facebook Login popup
      const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);

      if (result.isCancelled) {
        Alert.alert('Login cancelled');
        return;
      }

      // Get Access Token
      const data = await AccessToken.getCurrentAccessToken();

      if (!data) {
        Alert.alert('Something went wrong getting access token');
        return;
      }

      console.log('Access Token:', data.accessToken.toString());
      Alert.alert('Login Successful!', `Token: ${data.accessToken.toString()}`);

      // Get User Profile Info
      const profile = await Profile.getCurrentProfile();
      if (profile) {
        console.log('User ID:', profile.userID);
        console.log('Name:', profile.name);
        Alert.alert('User Info', `Name: ${profile.name}\nID: ${profile.userID}`);
      }

    } catch (error) {
      console.log('Login fail with error: ' + error);
      Alert.alert('Login Error', error.message);
    }
  };

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Button title="Login with Facebook" onPress={handleFacebookLogin} />
    </View>
  );
}
