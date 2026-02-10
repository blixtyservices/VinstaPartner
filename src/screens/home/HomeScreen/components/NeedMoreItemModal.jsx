import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const NeedMoreItemModal = ({ visible, onClose, onNeedMoreTime, onCancelOrder }) => {
  const [activeSection, setActiveSection] = useState('needMoreTime');
  const [selectedReason, setSelectedReason] = useState('');
  const [otherReason, setOtherReason] = useState('');

  const delayReasons = [
    { id: '1', icon: '📊', title: 'High order volume at the moment', desc: 'Currently experiencing high number of orders' },
    { id: '2', icon: '🍳', title: 'Item requires exting preparation time', desc: 'This specific item takes longer to prepare' },
    { id: '3', icon: '🏃‍♂️', title: 'Kitchen currently handling peak-hour orders', desc: 'Busy peak hours causing delays' },
    { id: '4', icon: '👨‍🍳', title: 'Limited kitchen staff currently available', desc: 'Shortage of staff in kitchen' },
  ];

  const cancelReasons = [
    {
      id: '1',
      icon: '🍳',
      title: 'Unable to prepare the order',
      desc: 'Technical or equipment issues preventing preparation'
    },
    {
      id: '2',
      icon: '⚠️',
      title: 'Unexpected kitchen issue',
      desc: 'Unexpected problem in the kitchen operations'
    },
    {
      id: '3',
      icon: '📞',
      title: 'Customer requested cancellation',
      desc: 'Customer called and asked to cancel the order'
    },
    {
      id: '4',
      icon: '🚫',
      title: 'Fake order',
      desc: 'Suspected fraudulent or fake order placed'
    },
  ];

  const handleNeedMoreTimeSubmit = () => {
    const reason = selectedReason === 'other' ? otherReason :
      delayReasons.find(r => r.id === selectedReason)?.title || selectedReason;
    onNeedMoreTime(reason);
    onClose();
  };

  const handleCancelOrderSubmit = () => {
    const reason = selectedReason === 'other' ? otherReason :
      cancelReasons.find(r => r.id === selectedReason)?.title || selectedReason;
    onCancelOrder(reason);
    onClose();
  };

  const renderNeedMoreTimeSection = () => (
    <View style={styles.sectionContent}>
      {/* Left Arrow Icon */}
      <TouchableOpacity
        style={styles.leftArrow}
        onPress={() => {
          setActiveSection('cancelOrder');
          setSelectedReason('');
          setOtherReason('');
        }}
      >
        <Image
          source={require('../../../../assets/rightarrow.png')}
          style={styles.leftArrowIcon}
        />
      </TouchableOpacity>

      {/* Heading */}
      <View style={styles.headingContainer}>
        <Text style={styles.sectionHeading}>Need more time</Text>
      </View>

      {/* Reason for delay */}
      <Text style={styles.subHeading}>Reason for delay</Text>

      {/* Description */}
      <Text style={styles.label}>Select why you need more time for prepare for this order</Text>

      {/* Options with icons on left */}
      <View style={styles.optionsContainer}>
        {delayReasons.map((reason) => (
          <TouchableOpacity
            key={reason.id}
            style={[
              styles.optionCard,
              selectedReason === reason.id && styles.selectedOption
            ]}
            onPress={() => setSelectedReason(reason.id)}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>{reason.icon}</Text>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>{reason.title}</Text>
                <Text style={styles.optionDesc}>{reason.desc}</Text>
              </View>
              {selectedReason === reason.id && (
                <View style={styles.checkbox}>
                  <Text style={styles.checkmark}>✓</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {/* Other option */}
        <TouchableOpacity
          style={[
            styles.optionCard,
            selectedReason === 'other' && styles.selectedOption
          ]}
          onPress={() => setSelectedReason('other')}
        >
          <View style={styles.optionContent}>
            <Text style={styles.optionIcon}>📝</Text>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Other</Text>
              <Text style={styles.optionDesc}>Any other reason for delay</Text>
            </View>
            {selectedReason === 'other' && (
              <View style={styles.checkbox}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* Other reason text area */}
      {selectedReason === 'other' && (
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Please specify your reason for needing more time..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            value={otherReason}
            onChangeText={setOtherReason}
          />
        </View>
      )}

      {/* Submit button */}
      <TouchableOpacity
        style={[
          styles.submitButton,
          !selectedReason && styles.disabledButton
        ]}
        onPress={handleNeedMoreTimeSubmit}
        disabled={!selectedReason}
      >
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCancelOrderSection = () => (
    <View style={styles.sectionContent}>
      {/* Right Arrow Icon */}
      <TouchableOpacity
        style={styles.rightArrow}
        onPress={() => {
          setActiveSection('needMoreTime');
          setSelectedReason('');
          setOtherReason('');
        }}
      >
        <Image
          source={require('../../../../assets/rightarrow.png')}
          style={styles.rightArrowIcon}
        />
      </TouchableOpacity>

      {/* Heading */}
      <View style={styles.headingContainer}>
        <Text style={styles.sectionHeading}>Cancel order</Text>
      </View>

      {/* Reason for cancellation */}
      <Text style={styles.subHeading}>Reason for cancellation</Text>

      {/* Description */}
      <Text style={styles.label}>Select why you want to cancel this order</Text>

      {/* Options with icons on left */}
      <View style={styles.optionsContainer}>
        {cancelReasons.map((reason) => (
          <TouchableOpacity
            key={reason.id}
            style={[
              styles.optionCard,
              selectedReason === reason.id && styles.selectedOption
            ]}
            onPress={() => setSelectedReason(reason.id)}
          >
            <View style={styles.optionContent}>
              <Text style={styles.optionIcon}>{reason.icon}</Text>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>{reason.title}</Text>
                <Text style={styles.optionDesc}>{reason.desc}</Text>
              </View>
              {selectedReason === reason.id && (
                <View style={styles.checkbox}>
                  <Text style={styles.checkmark}>✓</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {/* Other option */}
        <TouchableOpacity
          style={[
            styles.optionCard,
            selectedReason === 'other' && styles.selectedOption
          ]}
          onPress={() => setSelectedReason('other')}
        >
          <View style={styles.optionContent}>
            <Text style={styles.optionIcon}>📝</Text>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Other</Text>
              <Text style={styles.optionDesc}>Any other reason for cancellation</Text>
            </View>
            {selectedReason === 'other' && (
              <View style={styles.checkbox}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* Other reason text area */}
      {selectedReason === 'other' && (
        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Please specify your reason for cancelling..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            value={otherReason}
            onChangeText={setOtherReason}
          />
        </View>
      )}

      {/* Cancel order button */}
      <TouchableOpacity
        style={[
          styles.submitButton,
          styles.cancelButton,
          !selectedReason && styles.disabledButton
        ]}
        onPress={handleCancelOrderSubmit}
        disabled={!selectedReason}
      >
        <Text style={styles.submitButtonText}>Cancel Order</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Close button in header */}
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
          </View>

          <ScrollView style={styles.contentContainer}>
            {activeSection === 'needMoreTime'
              ? renderNeedMoreTimeSection()
              : renderCancelOrderSection()
            }
          </ScrollView>
        </View>
      </View>
    </Modal>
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
    maxHeight: '90%',
    position: 'relative',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 10,
  },
  closeButton: {
    padding: 5,
    zIndex: 10,
  },
  closeIcon: {
    width: 24,
    height: 24,
    tintColor: '#666',
  },
  contentContainer: {
    maxHeight: 500,
  },
  sectionContent: {
    paddingBottom: 30,
    paddingHorizontal: 5,
  },
  leftArrow: {
    position: 'absolute',
    left: 0,
    top: 0,
    zIndex: 5,
    padding: 10,
  },
  rightArrow: {
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 5,
    padding: 10,
  },
  leftArrowIcon: {
    width: 24,
    height: 24,
    tintColor: '#E87C23',
  },
  rightArrowIcon: {
    width: 24,
    height: 24,
    tintColor: '#E87C23',
  },
  headingContainer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  sectionHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
  },
  subHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    lineHeight: 20,
  },
  optionsContainer: {
    marginBottom: 25,
  },
  optionCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F8F9FA',
  },
  selectedOption: {
    borderColor: '#E87C23',
    backgroundColor: '#FFF8F3',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 16,
    width: 30,
    textAlign: 'center',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
    lineHeight: 20,
  },
  optionDesc: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E87C23',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  textAreaContainer: {
    marginTop: 10,
    marginBottom: 25,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    padding: 16,
    fontSize: 14,
    color: '#333',
    minHeight: 100,
    textAlignVertical: 'top',
    backgroundColor: '#F8F9FA',
  },
  submitButton: {
    backgroundColor: '#E87C23',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cancelButton: {
    backgroundColor: '#E87C23',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NeedMoreItemModal;