import { router } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../firebaseConfig";
import { storageHelper } from "../storage";

interface MahasiswaData {
  Nama: string;
  NIM: string;
  Jurusan: string;
  Angkatan: string;
}

export default function Home() {
  const [data, setData] = useState<MahasiswaData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const uid = storageHelper.getString("uid");
      if (!uid) throw new Error("User ID not found. Please login first.");

      const q = query(collection(db, "mahasiswa"), where("userId", "==", uid));
      const snap = await getDocs(q);

      const arr: MahasiswaData[] = [];
      snap.forEach((doc) => arr.push(doc.data() as MahasiswaData));

      setData(arr);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const logout = () => {
    storageHelper.remove("uid");
    router.replace("/login");
  };

  return (
    <View style={styles.container}>

      {/* LOGOUT BUTTON KANAN ATAS */}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollInner}>

        {/* JUDUL HALAMAN */}
        <Text style={styles.title}>Selamat Datang 👋</Text>

        {/* Loading */}
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#0047b3" />
            <Text style={styles.loading}>Memuat data...</Text>
          </View>
        )}

        {/* Error */}
        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>Terjadi Kesalahan</Text>
            <Text style={styles.errorMessage}>{error}</Text>
          </View>
        )}

        {/* Jika tidak ada data */}
        {!loading && !error && data.length === 0 && (
          <View style={styles.center}>
            <Text style={styles.empty}>Tidak ada data mahasiswa.</Text>
          </View>
        )}

        {/* Data Mahasiswa */}
        {!loading && !error && data.length > 0 && (
          <View style={styles.listContainer}>
            {data.map((mhs, i) => (
              <View key={i} style={styles.card}>
                <Text style={styles.cardItem}>
                  <Text style={styles.label}>Nama: </Text>
                  {mhs.Nama}
                </Text>
                <Text style={styles.cardItem}>
                  <Text style={styles.label}>NIM: </Text>
                  {mhs.NIM}
                </Text>
                <Text style={styles.cardItem}>
                  <Text style={styles.label}>Jurusan: </Text>
                  {mhs.Jurusan}
                </Text>
                <Text style={styles.cardItem}>
                  <Text style={styles.label}>Angkatan: </Text>
                  {mhs.Angkatan}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  /* Latar biru muda */
  container: {
    flex: 1,
    backgroundColor: "#a0d8ff",
  },

  /* Logout merah di kanan atas */
  logoutButton: {
    position: "absolute",
    top: 25,
    right: 20,
    backgroundColor: "#ff3b30", // merah
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    zIndex: 50,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  scrollInner: {
    paddingTop: 80,
    alignItems: "center",
    paddingBottom: 40,
  },

  title: {
    color: "#0047b3",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },

  /* Loading */
  center: {
    padding: 35,
    alignItems: "center",
  },
  loading: {
    marginTop: 10,
    fontSize: 16,
    color: "#0047b3",
  },

  /* Error Box */
  errorBox: {
    backgroundColor: "#ffe5e5",
    borderLeftColor: "#d63031",
    borderLeftWidth: 4,
    width: "85%",
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
  },

  errorTitle: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 5,
  },

  errorMessage: {
    color: "#333",
  },

  /* Card data */
    listContainer: {
      flex: 1,
      backgroundColor: "#a0d8ff", // biru muda seperti login
      justifyContent: "center",
      alignItems: "center",
    },

  card: {
    width: 350,         // ⬅ kotak diperbesar
    backgroundColor: "#fff",
    borderRadius: 14,   // sudut sedikit lebih membulat
    borderWidth: 1,
    borderColor: "#fff",
    padding: 28,        // ⬅ padding lebih besar
    alignItems: "flex-start",
    elevation: 4,       // sedikit bayangan supaya elegan (Android)
    shadowColor: "#000",   // iOS shadow
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },                               

  cardItem: {
    fontSize: 15,
    marginBottom: 4,
  },

  label: {
    fontWeight: "700",
    color: "#0047b3",
  },

  empty: {
    fontSize: 16,
    color: "#0047b3",
    textAlign: "center",
  },
});
