import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
  Modal,
  Alert,
  TouchableOpacity
} from 'react-native';

// Tamanho da tela para cálculo do layout da grade
const { width } = Dimensions.get('window');
const NUM_COLUMNS = 3;
const IMAGE_SIZE = width / NUM_COLUMNS - 4; // Subtrai o margin/padding

// Dados Iniciais das Imagens
// Em um aplicativo real, isso viria de uma API ou de ativos locais.
const initialImages = [
  { id: '1', uri: 'https://picsum.photos/id/10/200/200', title: 'Natureza 1' },
  { id: '2', uri: 'https://picsum.photos/id/20/200/200', title: 'Cidade 1' },
  { id: '3', uri: 'https://picsum.photos/id/30/200/200', title: 'Abstrato 1' },
  { id: '4', uri: 'https://picsum.photos/id/40/200/200', title: 'Pessoa 1' },
  { id: '5', uri: 'https://picsum.photos/id/50/200/200', title: 'Animal 1' },
  { id: '6', uri: 'https://picsum.photos/id/60/200/200', title: 'Comida 1' },
  { id: '7', uri: 'https://picsum.photos/id/70/200/200', title: 'Natureza 2' },
  { id: '8', uri: 'https://picsum.photos/id/80/200/200', title: 'Cidade 2' },
  { id: '9', uri: 'https://picsum.photos/id/90/200/200', title: 'Abstrato 2' },
];

/**
 * Componente da Galeria de Imagens com Gestos
 */
const ImageGalleryWithGestures = () => {
  const [images, setImages] = useState(initialImages);
  const [modalVisible, setModalVisible] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [contextMenuTarget, setContextMenuTarget] = useState(null); // Para o toque longo

  // --- Funções de Manipulação ---

  /**
   * Trata o Toque Simples (abrir imagem em tela cheia)
   */
  const handleSingleTap = useCallback((image) => {
    console.log(`Toque Simples: Exibir ${image.title}`);
    setFullScreenImage(image);
    setModalVisible(true);
  }, []);

  /**
   * Trata o Toque Longo (abrir menu de contexto)
   */
  const handleLongPress = useCallback((image) => {
    console.log(`Toque Longo: Abrir menu para ${image.title}`);
    // Usaremos um Alert simples para não complicar o Modal de tela cheia,
    // mas também demonstramos a lógica de remoção.
    // **OPCIONAL:** Se preferir usar um Modal de contexto, defina setContextMenuTarget(image)
    
    Alert.alert(
      "Opções da Imagem",
      `Deseja realmente excluir a imagem: ${image.title}?`,
      [
        {
          text: "Cancelar",
          style: "cancel"
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => handleDeleteImage(image.id)
        }
      ]
    );
  }, []);

  /**
   * Remove a imagem da lista usando .filter()
   */
  const handleDeleteImage = useCallback((id) => {
    console.log(`Excluindo imagem com ID: ${id}`);
    const newImages = images.filter(img => img.id !== id);
    setImages(newImages);
    // setContextMenuTarget(null); // Se estivesse usando um modal de contexto
  }, [images]);


  // --- Renderização de Itens ---

  const renderItem = ({ item }) => (
    <View style={styles.imageWrapper}>
      <Pressable
        onPress={() => handleSingleTap(item)}
        onLongPress={() => handleLongPress(item)}
        style={({ pressed }) => [
          styles.imageContainer,
          { opacity: pressed ? 0.7 : 1 } // Feedback visual ao toque
        ]}
      >
        <Image
          source={{ uri: item.uri }}
          style={styles.image}
        />
      </Pressable>
    </View>
  );

  // --- JSX Principal ---

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Galeria de Imagens</Text>
      <Text style={styles.instructions}>
        Toque: Tela Cheia | Toque Longo: Excluir
      </Text>

      <FlatList
        data={images}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={styles.list}
      />

      {/* Modal de Tela Cheia (Toque Simples) */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.fullScreenModal}>
          <Text style={styles.fullScreenTitle}>
            {fullScreenImage ? fullScreenImage.title : ''}
          </Text>

          {fullScreenImage && (
            <Image
              source={{ uri: fullScreenImage.uri }}
              style={styles.fullScreenImage}
              resizeMode="contain"
            />
          )}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.closeButtonText}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

// --- Estilos ---

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 10,
  },
  list: {
    // Permite que o conteúdo da grade fique no topo (sem preencher a tela se houver poucos itens)
  },
  imageWrapper: {
    width: width / NUM_COLUMNS,
    height: width / NUM_COLUMNS,
    padding: 2,
  },
  imageContainer: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  // Estilos do Modal de Tela Cheia
  fullScreenModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenTitle: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  fullScreenImage: {
    width: width,
    height: width, // Para manter a proporção no exemplo, mas pode ser ajustado
    maxWidth: '90%',
    maxHeight: '70%',
  },
  closeButton: {
    marginTop: 40,
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default ImageGalleryWithGestures;