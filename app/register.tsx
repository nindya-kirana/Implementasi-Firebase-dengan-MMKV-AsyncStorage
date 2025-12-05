import { router } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../firebaseConfig";
import { storageHelper } from "../storage";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [angkatan, setAngkatan] = useState("");
  const [loading, setLoading] = useState(false);

  const register = async () => {
    try {
      if (!email || !password || !nama || !nim || !jurusan || !angkatan) {
        alert("Semua field harus diisi!");
        return;
      }
      if (password !== confirmPassword) {
        alert("Password dan konfirmasi password tidak sama!");
        return;
      }
      if (password.length < 6) {
        alert("Password minimal 6 karakter!");
        return;
      }

      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;

      const mahasiswaData = {
        userId: userId,
        email: email,
        Nama: nama,
        NIM: nim,
        Jurusan: jurusan,
        Angkatan: angkatan,
        createdAt: new Date().toISOString(),
      };

      await addDoc(collection(db, "mahasiswa"), mahasiswaData);
      storageHelper.setString("uid", userId);

      alert("Registrasi berhasil!");
      router.replace("/home");

    } catch (err) {
      console.log(err);
      alert("Gagal mendaftar!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Registrasi Akun Mahasiswa</Text>

        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#888" secureTextEntry value={password} onChangeText={setPassword} />
        <TextInput style={styles.input} placeholder="Konfirmasi Password" placeholderTextColor="#888" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />

        <TextInput style={styles.input} placeholder="Nama Lengkap" placeholderTextColor="#888" value={nama} onChangeText={setNama} />
        <TextInput style={styles.input} placeholder="NIM" placeholderTextColor="#888" keyboardType="numeric" value={nim} onChangeText={setNim} />
        <TextInput style={styles.input} placeholder="Jurusan" placeholderTextColor="#888" value={jurusan} onChangeText={setJurusan} />
        <TextInput style={styles.input} placeholder="Angkatan" placeholderTextColor="#888" keyboardType="numeric" value={angkatan} onChangeText={setAngkatan} />

        <TouchableOpacity style={styles.button} onPress={register} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Daftar</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")} style={{ marginTop: 15 }}>
          <Text style={styles.linkText}>
            Sudah punya akun? <Text style={styles.linkBold}>Masuk di sini</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#a0d8ff", // biru muda seluruh layar
    justifyContent: "center",
    alignItems: "center",
  },

  formContainer: {
    width: "90%",           // FORM SEKARANG MELEBAR
    maxWidth: 450,          // BATAS MAKSIMAL BIAR TIDAK KELEBARAN
    padding: 30,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderColor: "#ffffff",
    borderWidth: 1,
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0047b3",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    width: "100%",
    backgroundColor: "#fff", // input putih
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    color: "#000",
    marginBottom: 12,
    fontSize: 15,
  },

  button: {
    width: "100%",
    backgroundColor: "#0047b3", // biru tua
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  linkText: {
    fontSize: 14,
    color: "#000",
  },

  linkBold: {
    color: "#0047b3",
    fontWeight: "700",
  },
});
