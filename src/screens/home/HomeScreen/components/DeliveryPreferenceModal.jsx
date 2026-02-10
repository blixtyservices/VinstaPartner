import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const DeliveryPreferenceModal = ({ visible, onClose, onSelect }) => {
  const [selectedOption, setSelectedOption] = useState('self');
  const [showDeliveryPartnersModal, setShowDeliveryPartnersModal] = useState(false);
  const [showVinstaConnectingModal, setShowVinstaConnectingModal] = useState(false);
  const [showRiderAssignedModal, setShowRiderAssignedModal] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [vinstaTimer, setVinstaTimer] = useState(null);

  const deliveryOptions = [
    {
      id: 'self',
      title: 'Self delivery',
      description: 'Manage deliveries independently with your in-house team',
      icon: require('../../../../assets/scooter.png'),
    },
    {
      id: 'vinsta',
      title: 'Vinsta delivery',
      description: '"Deliver orders through Vinsta\'s delivery network."',
      icon: require('../../../../assets/scooter.png'),
    },
  ];

  const deliveryPartners = [
    {
      id: 1,
      name: 'Mann Sharma',
      partnerId: 'DKS-50IF9',
      image: require('../../../../assets/user.png')
    },
    {
      id: 2,
      name: 'Mann Sharma',
      partnerId: 'DKS-50IF9',
      image: require('../../../../assets/user.png')
    },
    {
      id: 3,
      name: 'Mann Sharma',
      partnerId: 'DKS-50IF9',
      image: require('../../../../assets/user.png')
    },
    {
      id: 4,
      name: 'Mann Sharma',
      partnerId: 'DKS-50IF9',
      image: require('../../../../assets/user.png')
    },
    {
      id: 5,
      name: 'Mann Sharma',
      partnerId: 'DKS-50IF9',
      image: require('../../../../assets/user.png')
    },
  ];

  useEffect(() => {
    // Clean up timer on unmount
    return () => {
      if (vinstaTimer) {
        clearTimeout(vinstaTimer);
      }
    };
  }, [vinstaTimer]);

  const handleSelect = (id) => {
    setSelectedOption(id);
    if (id === 'self') {
      setShowDeliveryPartnersModal(true);
    } else if (id === 'vinsta') {
      setShowVinstaConnectingModal(true);

      // Start timer for 1 minute (60000ms) to show rider assigned modal
      const timer = setTimeout(() => {
        setShowVinstaConnectingModal(false);
        setShowRiderAssignedModal(true);
      }, 60000); // 1 minute = 60000 milliseconds

      setVinstaTimer(timer);
    }
  };

  const handlePartnerSelect = (partner) => {
    setSelectedPartner(partner);
  };

  const handlePartnerConfirm = () => {
    setShowDeliveryPartnersModal(false);
    onSelect('self');
    onClose();
  };

  const handlePartnerClose = () => {
    setShowDeliveryPartnersModal(false);
  };

  const handleCallPartner = (partner) => {
    console.log('Calling partner:', partner.name);
  };

  const handleMessagePartner = (partner) => {
    console.log('Messaging partner:', partner.name);
  };

  const handleVinstaClose = () => {
    setShowVinstaConnectingModal(false);
    if (vinstaTimer) {
      clearTimeout(vinstaTimer);
    }
  };

  const handleRiderAssignedClose = () => {
    setShowRiderAssignedModal(false);
    onSelect('vinsta');
    onClose();
  };

  return (
    <>
      {/* Main Delivery Preference Modal */}
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
              >
                <Image
                  source={require('../../../../assets/close.png')}
                  style={styles.closeIcon}
                />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Select delivery preference</Text>
              <Text style={styles.modalSubtitle}>
                Select delivery preference do you want for this order
              </Text>
            </View>

            <View style={styles.optionsContainer}>
              {deliveryOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    styles.optionCard,
                    selectedOption === option.id && styles.selectedOption,
                  ]}
                  onPress={() => handleSelect(option.id)}
                >
                  <View style={styles.optionContent}>
                    <View style={[
                      styles.iconBox,
                      selectedOption === option.id && styles.selectedIconBox
                    ]}>
                      <Image
                        source={option.icon}
                        style={[
                          styles.optionIcon,
                          selectedOption === option.id && styles.selectedOptionIcon
                        ]}
                      />
                    </View>

                    <View style={styles.textContainer}>
                      <View style={styles.titleRow}>
                        <Text style={styles.optionTitle}>{option.title}</Text>
                        <Image
                          source={require('../../../../assets/rightarrow.png')}
                          style={[
                            styles.arrowIcon,
                            selectedOption === option.id && styles.selectedArrow,
                          ]}
                        />
                      </View>
                      <Text style={styles.optionDescription}>
                        {option.description}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* Delivery Partners Modal */}
      <Modal
        visible={showDeliveryPartnersModal}
        animationType="slide"
        transparent={true}
        onRequestClose={handlePartnerClose}
      >
        <View style={styles.partnersModalOverlay}>
          <View style={styles.partnersModalContainer}>
            <View style={styles.partnersModalHeader}>
              <TouchableOpacity
                style={styles.partnersCloseButton}
                onPress={handlePartnerClose}
              >
                <Image
                  source={require('../../../../assets/close.png')}
                  style={styles.partnersCloseIcon}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.partnersModalContent}>
              <Text style={styles.partnersTitle}>Available delivery partner</Text>
              <Text style={styles.partnersSubtitle}>
                Select delivery partner for selected self-delivery option
              </Text>

              <Text style={styles.selectPartnerHeading}>Select your delivery partner</Text>

              <ScrollView style={styles.partnersList}>
                {deliveryPartners.map((partner) => (
                  <TouchableOpacity
                    key={partner.id}
                    style={[
                      styles.partnerCard,
                      selectedPartner?.id === partner.id && styles.selectedPartnerCard,
                    ]}
                    onPress={() => handlePartnerSelect(partner)}
                  >
                    <View style={styles.partnerLeft}>
                      <Image
                        source={partner.image}
                        style={styles.partnerImage}
                      />
                      <View style={styles.partnerInfo}>
                        <Text style={styles.partnerId}>ID: {partner.partnerId}</Text>
                        <Text style={styles.partnerName}>{partner.name}</Text>
                      </View>
                    </View>

                    <View style={styles.partnerActions}>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => handleCallPartner(partner)}
                      >
                        <Image
                          source={require('../../../../assets/call.png')}
                          style={styles.callIcon}
                        />
                        <Text style={styles.callText}>Call</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.actionButton, styles.messageButton]}
                        onPress={() => handleMessagePartner(partner)}
                      >
                        <Image
                          source={require('../../../../assets/message.png')}
                          style={styles.messageIcon}
                        />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.partnersModalActions}>
                <TouchableOpacity
                  style={[styles.partnersActionButton, styles.cancelButton]}
                  onPress={handlePartnerClose}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.partnersActionButton,
                    styles.confirmButton,
                    !selectedPartner && styles.disabledButton
                  ]}
                  onPress={handlePartnerConfirm}
                  disabled={!selectedPartner}
                >
                  <Text style={styles.confirmButtonText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Vinsta Connecting Modal */}
      <Modal
        visible={showVinstaConnectingModal}
        animationType="slide"
        transparent={true}
        onRequestClose={handleVinstaClose}
      >
        <View style={styles.vinstaModalOverlay}>
          <View style={styles.vinstaModalContainer}>
            {/* Close Button Overlay on Map */}
            <View style={styles.vinstaCloseButtonContainer}>
              <TouchableOpacity
                style={styles.vinstaCloseButton}
                onPress={handleVinstaClose}
              >
                <Image
                  source={require('../../../../assets/close.png')}
                  style={styles.vinstaCloseIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Full Screen Map */}
            <View style={styles.mapContainer}>
              <Image
                source={require('../../../../assets/mapNbg.png')}
                style={styles.mapImage}
                resizeMode="cover"
              />

              {/* Vinsta Logo Overlay (Transparent Background) */}
              <View style={styles.vinstaLogoContainer}>
                <Image
                  source={require('../../../../assets/vinstaDelivery.png')}
                  style={styles.vinstaLogo}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Content Section */}
            <View style={styles.vinstaContent}>
              <Text style={styles.connectingText}>Connecting to vinsta rider</Text>
              <Text style={styles.connectingSubText}>
                Connecting you to rider for order #1234567
              </Text>

              {/* Food Details */}
              <View style={styles.foodDetailsContainer}>
                <Image
                  source={require('../../../../assets/b1.png')}
                  style={styles.foodImage}
                />
                <View style={styles.foodInfo}>
                  <View style={styles.orderIdRow}>
                    <Text style={styles.orderId}>#265896</Text>
                    <Text style={styles.orderPrice}>₹199</Text>
                  </View>
                  <Text style={styles.orderItem}>1 x Spicy Paneer Burger</Text>
                  <Text style={styles.orderDate}>20 Jun, 10:30 - 3 Items</Text>
                </View>
              </View>

              {/* Preparation Time and Distance */}
              <View style={styles.detailsContainer}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Preparation time</Text>
                  <Text style={styles.detailValue}>20 mint</Text>
                </View>
                <View style={[styles.detailItem, styles.rightAlign]}>
                  <Text style={styles.detailLabel}>Expected Distance</Text>
                  <Text style={styles.detailValue}>4 k.m.</Text>
                </View>
              </View>

            </View>
          </View>
        </View>
      </Modal>

      {/* Rider Assigned Modal (After 1 minute) */}
      <Modal
        visible={showRiderAssignedModal}
        animationType="fade"
        transparent={true}
        onRequestClose={handleRiderAssignedClose}
      >
        <View style={styles.riderAssignedOverlay}>
          <View style={styles.riderAssignedContainer}>
            <View style={styles.riderAssignedContent}>
              {/* User Image */}
              <Image
                source={require('../../../../assets/user.png')}
                style={styles.riderImage}
              />

              {/* Rider Name */}
              <Text style={styles.riderName}>Mann Sharma</Text>

              {/* Message */}
              <Text style={styles.riderMessage}>
                Order accepted! Delivery partner Mann Sharma is now assigned to your request and preparing for pickup. You'll be able to track his movement in real time once he starts heading toward the store.
              </Text>

              {/* Loader Icon */}
              <View style={styles.riderLoaderContainer}>
                <Image
                  source={require('../../../../assets/greenloader.png')} // Replace with your loader icon
                  style={styles.riderLoaderIcon}
                />
              </View>

            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  // Original modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'left',
    color: '#333',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'left',
    lineHeight: 20,
  },
  closeButton: {
    alignSelf: 'flex-end',
    marginBottom: 10,
    padding: 5,
  },
  closeIcon: {
    width: 24,
    height: 24,
    tintColor: '#666',
  },
  optionsContainer: {
    marginBottom: 20,
  },
  optionCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  selectedOption: {
    borderColor: '#E87C23',
    backgroundColor: '#FFF8F0',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedIconBox: {
    borderColor: '#E87C23',
    backgroundColor: '#FFF8F0',
  },
  optionIcon: {
    width: 24,
    height: 24,
    tintColor: '#999',
  },
  selectedOptionIcon: {
    tintColor: '#E87C23',
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginTop: 2,
  },
  arrowIcon: {
    width: 20,
    height: 20,
    tintColor: '#999',
    marginLeft: 10,
    marginTop: 2,
  },
  selectedArrow: {
    tintColor: '#E87C23',
  },
  optionDescription: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    width: '90%',
  },

  // Delivery Partners Modal Styles
  partnersModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  partnersModalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  partnersModalHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  partnersCloseButton: {
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  partnersCloseIcon: {
    width: 24,
    height: 24,
    tintColor: '#666',
  },
  partnersModalContent: {
    padding: 20,
  },
  partnersTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  partnersSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  selectPartnerHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  partnersList: {
    maxHeight: 350,
    marginBottom: 10,
  },
  partnerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedPartnerCard: {
    borderColor: '#E87C23',
    backgroundColor: '#FFF8F0',
  },
  partnerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  partnerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  partnerInfo: {
    flex: 1,
  },
  partnerId: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  partnerName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  partnerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E87C23',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center',
    minWidth: 70,
  },
  messageButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E87C23',
    paddingHorizontal: 10,
  },
  callIcon: {
    width: 16,
    height: 16,
    tintColor: '#fff',
    marginRight: 6,
  },
  messageIcon: {
    width: 16,
    height: 16,
    tintColor: '#E87C23',
  },
  callText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  partnersModalActions: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 12,
  },
  partnersActionButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  confirmButton: {
    backgroundColor: '#E87C23',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },

  // Vinsta Connecting Modal Styles
  vinstaModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  vinstaModalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: SCREEN_HEIGHT * 0.85, 
    overflow: 'hidden',
  },
  vinstaCloseButtonContainer: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 10,
  },
  vinstaCloseButton: {
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
  },
  vinstaCloseIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  mapContainer: {
    height: SCREEN_HEIGHT * 0.45,
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  vinstaLogoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vinstaLogo: {
    width: 250,
    height: 250,
  },
  vinstaContent: {
    padding: 20,
  },
  connectingText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
    textAlign: 'left',
  },
  connectingSubText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'left',
    marginBottom: 20,
    lineHeight: 20,
  },
  foodDetailsContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  foodImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  foodInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  orderIdRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  orderPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E87C23',
  },
  orderItem: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 12,
    color: '#666',
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  detailItem: {
    flex: 1,
  },
  rightAlign: {
    alignItems: 'flex-end',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  waitingText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  loadingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#1FCB4F',
    marginHorizontal: 5,
  },

  // Rider Assigned Modal Styles
  riderAssignedOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  riderAssignedContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: SCREEN_WIDTH * 0.85,
    maxHeight: SCREEN_HEIGHT * 0.75,
    padding: 25,
  },
  riderAssignedContent: {
    alignItems: 'center',
  },
  riderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  riderName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  riderMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  riderLoaderContainer: {
    marginBottom: 25,
  },
  riderLoaderIcon: {
    width: 50,
    height: 50,
    tintColor: '#1FCB4F',
  },
  riderAssignedButton: {
    backgroundColor: '#E87C23',
    borderRadius: 10,
    paddingHorizontal: 40,
    paddingVertical: 15,
    alignItems: 'center',
    minWidth: 150,
  },
  riderAssignedButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DeliveryPreferenceModal;