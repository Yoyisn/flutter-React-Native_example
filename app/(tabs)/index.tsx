import React, { useRef, useState } from 'react';
import {
  Animated,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const fade = useRef(new Animated.Value(0)).current;
  const [message, setMessage] = useState('');

  const USERNAME = "admin";
  const PASSWORD = "1234";

  const login = () => {
    // Reiniciar animación
    fade.setValue(0);

    Animated.timing(fade, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    if (user === USERNAME && pass === PASSWORD) {
      setMessage("✔ Login exitoso!");
    } else {
      setMessage("✘ Usuario o contraseña incorrectos");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Iniciar Sesión</Text>

        <TextInput
          style={styles.input}
          placeholder="Usuario"
          placeholderTextColor="#aaa"
          value={user}
          onChangeText={setUser}
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={pass}
          onChangeText={setPass}
        />

        <TouchableOpacity style={styles.btn} onPress={login}>
          <Text style={styles.btnText}>Entrar</Text>
        </TouchableOpacity>

        <Animated.Text style={[styles.message, { opacity: fade }]}>
          {message}
        </Animated.Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  card: {
    width: '85%',
    padding: 25,
    borderRadius: 20,
    backgroundColor: '#1E1E1E',
    elevation: 10,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#2A2A2A',
    color: 'white',
    marginVertical: 10,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
  },
  btn: {
    backgroundColor: '#4A80F0',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
  message: {
    marginTop: 20,
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
});