import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import auth from '@react-native-firebase/auth';

const Register = props => {
  const register = async (values, {setSubmitting, resetForm}) => {
    try {
      let response = await auth().createUserWithEmailAndPassword(
        values.email,
        values.password,
      );

      resetForm({});
      if (response) {
        props.navigation.navigate('HomeStack');
      } else {
        alert('Kayıt olma işlemi başarısız!');
        setSubmitting(false);
      }
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log('Bu email adresi farklı bir hesapta kullanılıyor!');
      }

      if (error.code === 'auth/invalid-email') {
        console.log('Bu email adresi geçersiz!');
      }
      if (error.code === 'auth/weak-password') {
        alert('Şifreniz çok kısa!');
      }
      setSubmitting(false);
    }
  };

  return (
    <View style={style.container}>
      <View style={style.header}>
        <Text style={style.logo}>Radio App</Text>
      </View>
      <Formik
        initialValues={{
          email: '',
          password: '',
        }}
        onSubmit={register}
        validationSchema={Yup.object().shape({
          email: Yup.string()
            .email('Email adresnizi düzgün girin*')
            .required('Email alanı zorunludur*'),
          password: Yup.string().required('Şifre alanı zorunludur*'),
        })}>
        {({
          values,
          handleSubmit,
          errors,
          handleChange,
          isValid,
          isSubmitting,
        }) => (
          <View style={style.formContainer}>
            <View style={style.inputContainer}>
              <TextInput
                keyboardType={'email-address'}
                value={values.email}
                autoCapitalize="none"
                placeholderTextColor={'#fff'}
                onChangeText={handleChange('email')}
                placeholder="Email Adresiniz"
                style={style.input}
              />
              {errors.email && <Text style={style.error}>{errors.email}</Text>}
            </View>

            <View style={style.inputContainer}>
              <TextInput
                value={values.password}
                autoCapitalize="none"
                placeholderTextColor={'#fff'}
                onChangeText={handleChange('password')}
                placeholder="Şifre"
                style={style.input}
                secureTextEntry={true}
              />
              {errors.password && (
                <Text style={style.error}>{errors.password}</Text>
              )}
            </View>

            <View style={style.inputContainer}>
              <TouchableOpacity
                style={style.btn}
                disabled={!isValid || isSubmitting}
                onPress={handleSubmit}>
                <Text style={style.btn_text}>Kayıt Ol</Text>
              </TouchableOpacity>
            </View>

            <View style={{flexDirection: 'row', justifyContent: 'center'}}>
              <Text
                style={{
                  textAlign: 'center',
                  fontSize: 17,
                  color: '#ccc',
                }}>
                Mevcut hesabınız varsa
              </Text>

              <TouchableOpacity
                onPress={() => props.navigation.navigate('Login')}
                style={{
                  justifyContent: 'flex-start',
                  marginLeft: 7,
                }}>
                <Text
                  style={{
                    fontSize: 17,
                    color: '#08d657',
                    fontWeight: '700',
                  }}>
                  giriş yap
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 30,
  },
  logo: {
    fontSize: 30,
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  formContainer: {
    width: '100%',
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  input: {
    backgroundColor: '#161616',
    width: '100%',
    padding: 10,
    borderRadius: 8,
    color: '#ddd',
  },
  btn: {
    paddingHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: '#08d657',
    justifyContent: 'center',
    alignItems: 'center',
    width: 100,
    borderRadius: 5,
  },
  btn_text: {
    color: 'white',
    fontSize: 17,
    fontWeight: '700',
  },
  error: {
    fontSize: 13,
    color: 'orange',
  },
});

export default Register;
