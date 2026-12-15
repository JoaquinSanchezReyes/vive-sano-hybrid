import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
} from "react-native";

const INITIAL_PATIENTS = [
  {
    id: "VS-2048",
    name: "Elena Martínez",
    age: 68,
    address: "Av. Prat 450, Depto 204, Concepción",
    woundType: "Úlcera Venosa",
    tissueStatus: "80% Granulación",
    dimensions: "2.4 x 1.8 cm",
    supplies:
      "Solución salina estéril, Apósito hidrocelular 10x10, Venda compresiva",
    lastVisit: "14/12/2026",
    status: "En mejoría",
  },
  {
    id: "VS-2051",
    name: "Roberto Wilson",
    age: 74,
    address: "Calle O’Higgins 812, Hualpén",
    woundType: "Pie Diabético",
    tissueStatus: "Esfacelo moderado",
    dimensions: "3.1 x 2.0 cm",
    supplies: "Hidrogel amorfo, Gasa estéril, Apósito secundario",
    lastVisit: "13/12/2026",
    status: "Seguimiento",
  },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("enfermeria@vivesano.cl");
  const [password, setPassword] = useState("123456");
  const [screen, setScreen] = useState("dashboard"); // dashboard | detail | form
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [search, setSearch] = useState("");

  // Campos del formulario nuevo registro
  const [newName, setNewName] = useState("");
  const [newWoundType, setNewWoundType] = useState("Úlcera Venosa");
  const [newTissue, setNewTissue] = useState("Granulación");
  const [newDimensions, setNewDimensions] = useState("");
  const [newSupplies, setNewSupplies] = useState("");
  const [photoAttached, setPhotoAttached] = useState(false);

  const handleLogin = () => {
    if (email.trim() && password.length >= 4) {
      setIsLoggedIn(true);
    } else {
      Alert.alert(
        "Error",
        "Ingresa credenciales válidas (mínimo 4 caracteres).",
      );
    }
  };

  const handleSaveRecord = () => {
    if (!newName.trim() || !newSupplies.trim()) {
      Alert.alert(
        "Campos requeridos",
        "Completa el nombre del paciente y los insumos utilizados.",
      );
      return;
    }
    const newEntry = {
      id: `VS-${Math.floor(2060 + Math.random() * 900)}`,
      name: newName,
      age: 65,
      address: "Visita domiciliaria - Gran Concepción",
      woundType: newWoundType,
      tissueStatus: newTissue,
      dimensions: newDimensions || "2.0 x 1.5 cm",
      supplies: newSupplies,
      lastVisit: "15/12/2026",
      status: "Sincronizado",
    };
    setPatients([newEntry, ...patients]);
    setNewName("");
    setNewDimensions("");
    setNewSupplies("");
    setPhotoAttached(false);
    setScreen("dashboard");
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.loginWrapper}>
          <View style={styles.brandBox}>
            <Text style={styles.brandTitle}>vivesano.</Text>
            <Text style={styles.brandSubtitle}>
              Enfermería Clínica en Terreno (iOS / Android)
            </Text>
          </View>

          <Text style={styles.heading}>Iniciar Sesión</Text>
          <Text style={styles.subtext}>
            Accede a tu ruta diaria y registros clínicos sincronizados.
          </Text>

          <Text style={styles.label}>Correo institucional</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="nombre@vivesano.cl"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••"
          />

          <TouchableOpacity style={styles.primaryBtn} onPress={handleLogin}>
            <Text style={styles.primaryBtnText}>
              Ingresar al Panel Clínico →
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.woundType.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {/* Top Navbar */}
      <View style={styles.navbar}>
        <View>
          <Text style={styles.navBrand}>vivesano.</Text>
          <Text style={styles.syncBadge}>● Cloud Sync Activo (API REST)</Text>
        </View>
        <TouchableOpacity onPress={() => setIsLoggedIn(false)}>
          <Text style={styles.logoutText}>Salir</Text>
        </TouchableOpacity>
      </View>

      {screen === "dashboard" && (
        <ScrollView style={styles.content}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Resumen de Ruta Diaria</Text>
            <View style={styles.summaryRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{patients.length}</Text>
                <Text style={styles.statLabel}>Pacientes</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>100%</Text>
                <Text style={styles.statLabel}>Sincronizado</Text>
              </View>
            </View>
          </View>

          <TextInput
            style={styles.searchInput}
            placeholder="Buscar paciente o tipo de herida..."
            value={search}
            onChangeText={setSearch}
          />

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Fichas Clínicas Activas</Text>
            <TouchableOpacity
              style={styles.smallBtn}
              onPress={() => setScreen("form")}
            >
              <Text style={styles.smallBtnText}>+ Nueva Evaluación</Text>
            </TouchableOpacity>
          </View>

          {filteredPatients.map((patient) => (
            <TouchableOpacity
              key={patient.id}
              style={styles.card}
              onPress={() => {
                setSelectedPatient(patient);
                setScreen("detail");
              }}
            >
              <View style={styles.cardTop}>
                <Text style={styles.cardTitle}>{patient.name}</Text>
                <Text style={styles.tag}>{patient.woundType}</Text>
              </View>
              <Text style={styles.cardSub}>{patient.address}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.cardMeta}>
                  Tejido: {patient.tissueStatus}
                </Text>
                <Text style={styles.linkText}>Ver ficha →</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {screen === "detail" && selectedPatient && (
        <ScrollView style={styles.content}>
          <TouchableOpacity
            onPress={() => setScreen("dashboard")}
            style={styles.backBtn}
          >
            <Text style={styles.linkText}>← Volver a la lista</Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <Text style={styles.tag}>
              {selectedPatient.id} · {selectedPatient.status}
            </Text>
            <Text style={styles.detailTitle}>{selectedPatient.name}</Text>
            <Text style={styles.cardSub}>{selectedPatient.address}</Text>

            <View style={styles.divider} />
            <Text style={styles.detailLabel}>Clasificación de Herida:</Text>
            <Text style={styles.detailValue}>{selectedPatient.woundType}</Text>

            <Text style={styles.detailLabel}>
              Estado del Tejido y Dimensiones:
            </Text>
            <Text style={styles.detailValue}>
              {selectedPatient.tissueStatus} ({selectedPatient.dimensions})
            </Text>

            <Text style={styles.detailLabel}>Insumos Utilizados:</Text>
            <Text style={styles.detailValue}>{selectedPatient.supplies}</Text>

            <Text style={styles.detailLabel}>Última Evaluación:</Text>
            <Text style={styles.detailValue}>{selectedPatient.lastVisit}</Text>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => setScreen("form")}
          >
            <Text style={styles.primaryBtnText}>
              + Registrar Nueva Curación
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === "form" && (
        <ScrollView style={styles.content}>
          <TouchableOpacity
            onPress={() => setScreen("dashboard")}
            style={styles.backBtn}
          >
            <Text style={styles.linkText}>← Cancelar</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>Nueva Evaluación Clínica</Text>

          <Text style={styles.label}>Nombre del Paciente</Text>
          <TextInput
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
            placeholder="Ej. María González"
          />

          <Text style={styles.label}>Tipo de Herida</Text>
          <View style={styles.chipRow}>
            {["Úlcera Venosa", "Pie Diabético", "Quirúrgica"].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.chip,
                  newWoundType === type && styles.chipActive,
                ]}
                onPress={() => setNewWoundType(type)}
              >
                <Text
                  style={[
                    styles.chipText,
                    newWoundType === type && styles.chipTextActive,
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Estado del Tejido</Text>
          <TextInput
            style={styles.input}
            value={newTissue}
            onChangeText={setNewTissue}
            placeholder="Ej. Granulación 75%"
          />

          <Text style={styles.label}>Dimensiones (Largo x Ancho)</Text>
          <TextInput
            style={styles.input}
            value={newDimensions}
            onChangeText={setNewDimensions}
            placeholder="Ej. 2.5 x 1.8 cm"
          />

          <Text style={styles.label}>Insumos Utilizados</Text>
          <TextInput
            style={styles.input}
            value={newSupplies}
            onChangeText={setNewSupplies}
            placeholder="Ej. Suero fisiológico, apósito estéril"
          />

          <TouchableOpacity
            style={styles.photoBtn}
            onPress={() => setPhotoAttached(!photoAttached)}
          >
            <Text style={styles.photoBtnText}>
              {photoAttached
                ? "✓ Evidencia Fotográfica Adjuntada"
                : "📷 Capturar Fotografía de Herida"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleSaveRecord}
          >
            <Text style={styles.primaryBtnText}>Guardar y Sincronizar</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7FB", alignItems: "center" },
  loginWrapper: {
    width: "100%",
    maxWidth: 440,
    padding: 24,
    justifyContent: "center",
    flex: 1,
  },
  brandBox: {
    backgroundColor: "#E6F0FF",
    padding: 20,
    borderRadius: 14,
    marginBottom: 24,
  },
  brandTitle: { fontSize: 28, fontWeight: "800", color: "#1456D1" },
  brandSubtitle: { fontSize: 13, color: "#334155", marginTop: 4 },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 6,
  },
  subtext: { fontSize: 14, color: "#64748B", marginBottom: 20 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
  },
  primaryBtn: {
    backgroundColor: "#1456D1",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  primaryBtnText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  navbar: {
    width: "100%",
    maxWidth: 480,
    backgroundColor: "#FFFFFF",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  navBrand: { fontSize: 20, fontWeight: "800", color: "#1456D1" },
  syncBadge: {
    fontSize: 11,
    color: "#16A34A",
    fontWeight: "600",
    marginTop: 2,
  },
  logoutText: { color: "#EF4444", fontWeight: "600", fontSize: 14 },
  content: { width: "100%", maxWidth: 480, padding: 16 },
  summaryCard: {
    backgroundColor: "#1456D1",
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
  },
  summaryTitle: {
    color: "#DBEAFE",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
  summaryRow: { flexDirection: "row", justifyContent: "space-around" },
  statBox: { alignItems: "center" },
  statNumber: { color: "#FFFFFF", fontSize: 24, fontWeight: "800" },
  statLabel: { color: "#BFDBFE", fontSize: 12 },
  searchInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  smallBtn: {
    backgroundColor: "#1456D1",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  smallBtnText: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  tag: {
    backgroundColor: "#EFF6FF",
    color: "#1D4ED8",
    fontSize: 11,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  cardSub: { fontSize: 13, color: "#64748B", marginBottom: 10 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 8,
  },
  cardMeta: { fontSize: 12, color: "#475569" },
  linkText: { color: "#1456D1", fontWeight: "700", fontSize: 13 },
  backBtn: { marginBottom: 12 },
  detailTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 8,
    marginBottom: 4,
  },
  divider: { height: 1, backgroundColor: "#E2E8F0", marginVertical: 12 },
  detailLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    marginTop: 8,
  },
  detailValue: { fontSize: 14, color: "#0F172A", marginTop: 2 },
  chipRow: { flexDirection: "row", gap: 8, marginBottom: 6 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#E2E8F0",
  },
  chipActive: { backgroundColor: "#1456D1" },
  chipText: { fontSize: 12, color: "#334155", fontWeight: "600" },
  chipTextActive: { color: "#FFFFFF" },
  photoBtn: {
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#93C5FD",
    borderStyle: "dashed",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginTop: 16,
  },
  photoBtnText: { color: "#1D4ED8", fontWeight: "700", fontSize: 13 },
});
