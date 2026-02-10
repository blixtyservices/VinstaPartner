import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';

const ItemReadyComponent = ({ visible, onClose, orderId, riderName }) => {
  const [showETAInput, setShowETAInput] = useState(false);
  const [eta, setEta] = useState('');
  const [showCustomerConfirm, setShowCustomerConfirm] = useState(false);

  const handleMarkAsReady = () => {
    setShowETAInput(true);
  };

  const handleConfirmETA = () => {
    if (eta.trim()) {
      setShowETAInput(false);
      setShowCustomerConfirm(true);
    }
  };

  const handleNotifyCustomer = () => {
    // API call to notify customer
    console.log('Notifying customer with ETA:', eta);
    onClose();
  };

  return (
    <>
      {/* Main Item Ready Modal */}
      <Modal
        visible={visible && !showETAInput && !showCustomerConfirm}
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
              <Text style={styles.modalTitle}>Item Ready</Text>
              <View style={{ width: 40 }} />
            </View>

            <ScrollView style={styles.content}>
              <View style={styles.orderInfo}>
                <Text style={styles.orderId}>Order ID: {orderId}</Text>
                <Text style={styles.riderInfo}>Rider: {riderName}</Text>
              </View>

              <View style={styles.instructionCard}>
                <Text style={styles.instructionTitle}>Instructions</Text>
                <Text style={styles.instructionText}>
                  Please ensure all items are properly packed and ready for delivery.
                </Text>
                <Text style={styles.instructionText}>
                  Check that all items match the order details.
                </Text>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.readyButton}
                  onPress={handleMarkAsReady}
                >
                  <Text style={styles.readyButtonText}>Mark as Ready</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ETA Input Modal */}
      <Modal
        visible={showETAInput}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowETAInput(false)}
              >
                <Image
                  source={require('../../../../assets/close.png')}
                  style={styles.closeIcon}
                />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Set ETA</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
              <View style={styles.etaInputContainer}>
                <Text style={styles.etaLabel}>Estimated Time of Arrival</Text>
                <Text style={styles.etaSubLabel}>
                  How long will it take for the rider to reach the customer?
                </Text>

                <View style={styles.etaInputWrapper}>
                  <TextInput
                    style={styles.etaInput}
                    placeholder="Enter time in minutes"
                    placeholderTextColor="#999"
                    keyboardType="numeric"
                    value={eta}
                    onChangeText={setEta}
                  />
                  <Text style={styles.etaSuffix}>minutes</Text>
                </View>

                <View style={styles.quickTimeButtons}>
                  {[15, 20, 30, 45].map((time) => (
                    <TouchableOpacity
                      key={time}
                      style={styles.quickTimeButton}
                      onPress={() => setEta(time.toString())}
                    >
                      <Text style={styles.quickTimeText}>{time} min</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.confirmButton, !eta && styles.disabledButton]}
                  onPress={handleConfirmETA}
                  disabled={!eta}
                >
                  <Text style={styles.confirmButtonText}>Confirm ETA</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Customer Confirmation Modal */}
      <Modal
        visible={showCustomerConfirm}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => {
                  setShowCustomerConfirm(false);
                  onClose();
                }}
              >
                <Image
                  source={require('../../../../assets/close.png')}
                  style={styles.closeIcon}
                />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Notify Customer</Text>
              <View style={{ width: 40 }} />
            </View>

            <View style={styles.content}>
              <View style={styles.confirmationCard}>
                <Image
                  source={require('../../../../assets/tick.png')}
                  style={styles.successIcon}
                />
                <Text style={styles.confirmationTitle}>Ready for Delivery!</Text>
                <Text style={styles.confirmationText}>
                  Your items are marked as ready. The rider will be notified.
                </Text>

                <View style={styles.etaDisplay}>
                  <Text style={styles.etaDisplayLabel}>Estimated Delivery Time:</Text>
                  <Text style={styles.etaDisplayTime}>{eta} minutes</Text>
                </View>

                <Text style={styles.notificationText}>
                  Customer will be notified about the estimated delivery time.
                </Text>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.notifyButton}
                  onPress={handleNotifyCustomer}
                >
                  <Text style={styles.notifyButtonText}>Notify Customer</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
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
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  closeButton: {
    padding: 5,
  },
  closeIcon: {
    width: 24,
    height: 24,
    tintColor: '#666',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  content: {
    paddingBottom: 20,
  },
  orderInfo: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  riderInfo: {
    fontSize: 14,
    color: '#666',
  },
  instructionCard: {
    backgroundColor: '#FFF8F3',
    borderRadius: 10,
    padding: 16,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#E87C23',
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E87C23',
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  actionButtons: {
    marginTop: 20,
  },
  readyButton: {
    backgroundColor: '#E87C23',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  readyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  etaInputContainer: {
    marginBottom: 30,
  },
  etaLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  etaSubLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  etaInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  etaInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 15,
    color: '#333',
  },
  etaSuffix: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
  },
  quickTimeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickTimeButton: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  quickTimeText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  confirmButton: {
    backgroundColor: '#E87C23',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmationCard: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8F9FA',
    borderRadius: 15,
    marginBottom: 30,
  },
  successIcon: {
    width: 60,
    height: 60,
    marginBottom: 15,
  },
  confirmationTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  confirmationText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  etaDisplay: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  etaDisplayLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  etaDisplayTime: {
    fontSize: 24,
    fontWeight: '700',
    color: '#E87C23',
  },
  notificationText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  notifyButton: {
    backgroundColor: '#E87C23',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  notifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ItemReadyComponent;