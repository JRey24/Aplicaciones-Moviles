// app/index.js
// Pantalla principal - soporta múltiples tamaños de pantalla, orientaciones e idiomas

import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  useWindowDimensions,
  Modal,
  FlatList,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import { i18n, supportedLocales } from "../constants/i18n";

const LANGUAGE_FLAGS = {
  es: "🇪🇸",
  en: "🇺🇸",
  fr: "🇫🇷",
  de: "🇩🇪",
};

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const [locale, setLocale] = useState(i18n.locale);
  const [modalVisible, setModalVisible] = useState(false);

  // Cambiar idioma dinámicamente
  const changeLanguage = useCallback((lang) => {
    i18n.locale = lang;
    setLocale(lang);
    setModalVisible(false);
  }, []);

  // Traducción reactiva
  const t = useCallback(
    (key) => i18n.t(key),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale]
  );

  // Tamaños responsivos según el ancho de pantalla
  const isTablet = width >= 600;
  const isTV = width >= 1200;

  const titleSize = isTV ? 72 : isTablet ? 48 : 32;
  const buttonWidth = isTV ? 300 : isTablet ? 220 : 160;
  const buttonHeight = isTV ? 60 : isTablet ? 50 : 42;
  const buttonFontSize = isTV ? 24 : isTablet ? 18 : 15;
  const langBtnSize = isTablet ? 18 : 14;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Fondo nine-patch equivalente: imagen que se estira en el centro */}
      <ImageBackground
        source={require("../assets/background.png")}
        style={styles.background}
        resizeMode="cover" // Equivalente al nine-patch: cubre toda la pantalla
      >
        {/* Botón de cambio de idioma - esquina superior derecha */}
        <TouchableOpacity
          style={styles.langButton}
          onPress={() => setModalVisible(true)}
          accessibilityLabel={t("selectLanguage")}
        >
          <Text style={[styles.langButtonText, { fontSize: langBtnSize }]}>
            {LANGUAGE_FLAGS[locale]} {t("language")}
          </Text>
        </TouchableOpacity>

        {/* Contenido central */}
        <View style={styles.content}>
          <Text
            style={[styles.welcomeText, { fontSize: titleSize }]}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {t("welcome")}
          </Text>

          <TouchableOpacity
            style={[
              styles.enterButton,
              { width: buttonWidth, height: buttonHeight },
            ]}
            activeOpacity={0.8}
            onPress={() => {}}
            accessibilityRole="button"
          >
            <Text style={[styles.enterButtonText, { fontSize: buttonFontSize }]}>
              {t("enter")}
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      {/* Modal de selección de idioma */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, isTablet && { width: 360 }]}>
            <Text style={styles.modalTitle}>{t("selectLanguage")}</Text>
            <FlatList
              data={supportedLocales}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.langOption,
                    item === locale && styles.langOptionActive,
                  ]}
                  onPress={() => changeLanguage(item)}
                >
                  <Text style={styles.langOptionFlag}>{LANGUAGE_FLAGS[item]}</Text>
                  <Text
                    style={[
                      styles.langOptionText,
                      item === locale && styles.langOptionTextActive,
                    ]}
                  >
                    {i18n.t(
                      item === "es"
                        ? "spanish"
                        : item === "en"
                        ? "english"
                        : item === "fr"
                        ? "french"
                        : "german",
                      { locale: item }
                    )}
                  </Text>
                  {item === locale && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#42A5F5",
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  langButton: {
    position: "absolute",
    top: Platform.OS === "android" ? StatusBar.currentHeight + 12 : 16,
    right: 16,
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  langButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 32,
  },
  welcomeText: {
    color: "#ffffff",
    fontWeight: "900",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
    letterSpacing: 1,
  },
  enterButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.85)",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  enterButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    width: 300,
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 0,
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 12,
    color: "#1a1a2e",
    paddingHorizontal: 20,
  },
  langOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  langOptionActive: {
    backgroundColor: "#EBF5FF",
  },
  langOptionFlag: {
    fontSize: 22,
  },
  langOptionText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  langOptionTextActive: {
    color: "#1976D2",
    fontWeight: "700",
  },
  checkmark: {
    color: "#1976D2",
    fontSize: 18,
    fontWeight: "700",
  },
  modalClose: {
    alignSelf: "center",
    marginTop: 8,
    padding: 8,
  },
  modalCloseText: {
    fontSize: 18,
    color: "#999",
  },
});
