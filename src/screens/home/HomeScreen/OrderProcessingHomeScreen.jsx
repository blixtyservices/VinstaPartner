import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import Header from './components/Header';
import DeliveryPreferenceModal from '../../home/HomeScreen/components/DeliveryPreferenceModal';
import NeedMoreItemModal from '../../home/HomeScreen/components/NeedMoreItemModal';
import ItemReadyComponent from '../../home/HomeScreen/components/ItemReadyComponent';
const TABS = ['Preparing', 'Ready', 'Picked'];

export default function OrderProcessingHomeScreen() {
  const [activeTab, setActiveTab] = useState('Preparing');
  const [paymentType, setPaymentType] = useState('Paid');
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [preparationTime, setPreparationTime] = useState(20);
  const [countdown, setCountdown] = useState(120);
  const [selectedDelivery, setSelectedDelivery] = useState('self');
  const [modalKey, setModalKey] = useState(0);
  const [showNeedMoreItemModal, setShowNeedMoreItemModal] = useState(false);
  const [showItemReadyModal, setShowItemReadyModal] = useState(false);
  const [deliveryRider, setDeliveryRider] = useState({
    name: 'Mann Sharma',
    id: 'DKS-50IF9',
    image: require('../../../assets/user.png')
  });

  useEffect(() => {
    let timer;
    if (showNewOrderModal && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [showNewOrderModal, countdown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  const handleNeedMoreItem = () => {
    console.log('Need more item clicked');
    setShowNeedMoreItemModal(true);
  };

  // Add handlers for modal actions
  const handleNeedMoreTime = (reason) => {
    console.log('Need more time submitted:', reason);
    // Handle API call or state update for needing more time
    alert(`More time requested: ${reason}`);
  };
  const handleItemReady = () => {
    console.log('Item ready clicked');
    setShowItemReadyModal(true);
  };

  const handleCancelOrder = (reason) => {
    console.log('Order cancellation submitted:', reason);
    // Handle API call or state update for cancelling order
    alert(`Order cancelled: ${reason}`);
  };

  const ordersData = {
    Preparing: [
      {
        id: 1,
        orderId: '1223 689 0000',
        time: '8:00 P.M.',
        items: [
          {
            id: 1,
            name: '1 x Spicy Paneer Burger',
            desc: 'Additional cheese',
            price: '₹250.00',
            image: require('../../../assets/b1.png'),
          },
          {
            id: 2,
            name: '2 x Cold coffee',
            desc: 'Add less sugar',
            price: '₹250.00',
            image: require('../../../assets/b1.png'),
          },
        ],
        total: '₹500.00',
      },
    ],
    Ready: [
      {
        id: 2,
        orderId: '1223 689 0001',
        time: '8:15 P.M.',
        items: [
          {
            id: 1,
            name: '2 x Veg Pizza',
            desc: 'Extra cheese',
            price: '₹400.00',
            image: require('../../../assets/b1.png'),
          },
          {
            id: 2,
            name: '1 x Coke',
            desc: 'Regular',
            price: '₹60.00',
            image: require('../../../assets/b1.png'),
          },
        ],
        total: '₹460.00',
      },
    ],
    Picked: [
      {
        id: 3,
        orderId: '1223 689 0002',
        time: '7:30 P.M.',
        items: [
          {
            id: 1,
            name: '1 x Chicken Burger',
            desc: 'Spicy',
            price: '₹300.00',
            image: require('../../../assets/b1.png'),
          },
        ],
        total: '₹300.00',
      },
    ],
  };

  const currentOrders = ordersData[activeTab] || [];

  const newOrder = {
    orderId: '1223 689 0000',
    time: '8:00 P.M.',
    items: [
      {
        name: '1 × Spicy Paneer Burger',
        desc: 'Additional cheese',
        price: '₹250.00',
        image: require('../../../assets/b1.png')
      },
      {
        name: '2 × Cold coffee',
        desc: 'Add low sugar',
        price: '₹250.00',
        image: require('../../../assets/b1.png')
      },
    ],
    total: '₹500.00',
    customerName: 'Yasheen Sagner',
    address: 'Navneet Tower, Main Road Limbodi Indore (M.P.)',
    paymentStatus: 'Paid',
  };

  const handleNotificationClick = () => {
    console.log('Notification clicked, opening modal');
    setShowNewOrderModal(true);
    setCountdown(120);
    setPreparationTime(20);
    setModalKey(prev => prev + 1);
  };

  const handleAccept = () => {
    console.log('Accept button clicked');
    setShowNewOrderModal(false);
    setShowDeliveryModal(true);
    setCountdown(120);
  };

  const handleReject = () => {
    console.log('Reject button clicked');
    setShowNewOrderModal(false);
    setPreparationTime(20);
    setCountdown(120);
  };

  const handleDeliverySelect = (deliveryType) => {
    console.log('Delivery selected:', deliveryType);
    setSelectedDelivery(deliveryType);

    // Update rider info when delivery type is selected
    if (deliveryType === 'vinsta') {
      setDeliveryRider({
        name: 'Rahul Verma',
        id: 'VINS-45AB7',
        image: require('../../../assets/user.png')
      });
    } else {
      setDeliveryRider({
        name: 'Mann Sharma',
        id: 'DKS-50IF9',
        image: require('../../../assets/user.png')
      });
    }
  };

  const handleDeliveryConfirm = () => {
    console.log('Delivery confirmed');
    setShowDeliveryModal(false);
    setPreparationTime(20);
  };

  const handleDeliveryClose = () => {
    console.log('Delivery modal closed');
    setShowDeliveryModal(false);
  };

  const handleToggleDeliveryType = () => {
    setSelectedDelivery(prev => prev === 'self' ? 'vinsta' : 'self');

    // Update rider info when toggling
    if (selectedDelivery === 'self') {
      setDeliveryRider({
        name: 'Rahul Verma',
        id: 'VINS-45AB7',
        image: require('../../../assets/user.png')
      });
    } else {
      setDeliveryRider({
        name: 'Mann Sharma',
        id: 'DKS-50IF9',
        image: require('../../../assets/user.png')
      });
    }
  };

  const increaseTime = () => {
    setPreparationTime(prev => prev + 1);
  };

  const decreaseTime = () => {
    if (preparationTime > 1) {
      setPreparationTime(prev => prev - 1);
    }
  };

  const copyOrderId = () => {
    console.log('Order ID copied:', newOrder.orderId);
  };

  const handleCallRider = () => {
    console.log('Calling rider:', deliveryRider.name);
    // Implement actual calling functionality
  };

  const handleMessageRider = () => {
    console.log('Messaging rider:', deliveryRider.name);
    // Implement actual messaging functionality
  };




  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header />

        <View style={styles.tabRow}>
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.ordersContainer}>
          {activeTab === 'Preparing' && currentOrders.length > 0 && (
            <Text style={styles.sectionHeading}>
              Ongoing orders preparing
            </Text>
          )}

          {currentOrders.length === 0 ? (
            <View style={styles.emptyState}>
              <Image
                source={require('../../../assets/empty.png')}
                style={styles.emptyImg}
              />
              <Text style={styles.emptyTitle}>No orders found</Text>
              <Text style={styles.emptyDesc}>
                You don't have any orders in this section yet
              </Text>
            </View>
          ) : (
            currentOrders.map((order) => (
              <View key={order.id} style={styles.orderCard}>
                <View style={styles.cardHeader}>
                  <View>
                    <Text style={styles.orderId}>
                      Order Id :- {order.orderId}
                    </Text>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{activeTab}</Text>
                    </View>
                  </View>

                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.time}>{order.time}</Text>
                    {/* Toggle between Self delivery and Vinsta delivery on click */}
                    <TouchableOpacity
                      style={[
                        styles.deliveryToggleBadge,
                        selectedDelivery === 'vinsta' && styles.vinstaBadge
                      ]}
                      onPress={handleToggleDeliveryType}
                    >
                      <Text style={[
                        styles.deliveryToggleText,
                        selectedDelivery === 'vinsta' && styles.vinstaBadgeText
                      ]}>
                        {selectedDelivery === 'self' ? 'Self delivery' : 'Vinsta delivery'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {order.items.map((item) => (
                  <View key={item.id} style={styles.itemRow}>
                    <Image source={item.image} style={styles.foodImg} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemDesc}>{item.desc}</Text>
                    </View>
                    <Text style={styles.itemPrice}>{item.price}</Text>
                  </View>
                ))}

                <View style={styles.totalRow}>
                  <View style={styles.totalLeft}>
                    <Text style={styles.totalText}>Total order</Text>

                    <TouchableOpacity
                      style={styles.paymentDropdown}
                      onPress={() =>
                        setPaymentType(paymentType === 'Paid' ? 'COD' : 'Paid')
                      }
                    >
                      <Text style={styles.paymentText}>{paymentType}</Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.totalPrice}>{order.total}</Text>
                </View>

                <View style={styles.deliveryRow}>
                  <Text style={styles.deliveryLabel}>
                    Selected delivery method
                  </Text>
                  <TouchableOpacity
                    style={[
                      styles.deliveryMethodBadge,
                      selectedDelivery === 'vinsta' && styles.vinstaMethodBadge
                    ]}
                    onPress={handleToggleDeliveryType}
                  >
                    <Text style={[
                      styles.deliveryMethodText,
                      selectedDelivery === 'vinsta' && styles.vinstaMethodText
                    ]}>
                      {selectedDelivery === 'self' ? 'Self delivery' : 'Vinsta delivery'}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Show rider section only for Vinsta delivery */}
                {selectedDelivery === 'vinsta' && (
                  <View style={styles.riderSection}>
                    <Text style={styles.riderHeading}>Assigned rider</Text>
                    <View style={styles.riderCard}>
                      <View style={styles.riderLeft}>
                        <Image
                          source={deliveryRider.image}
                          style={styles.riderImg}
                        />
                        <View>
                          <Text style={styles.riderId}>ID: {deliveryRider.id}</Text>
                          <Text style={styles.riderName}>{deliveryRider.name}</Text>
                        </View>
                      </View>
                      <View style={styles.riderActions}>
                        <TouchableOpacity
                          style={styles.riderCallButton}
                          onPress={handleCallRider}
                        >
                          <Image
                            source={require('../../../assets/call.png')}
                            style={styles.riderCallIcon}
                          />
                          <Text style={styles.riderCallText}>Call</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.riderCallButton, styles.riderMessageButton]}
                          onPress={handleMessageRider}
                        >
                          <Image
                            source={require('../../../assets/message.png')}
                            style={styles.riderMessageIcon}
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    {/* Need More Item and Item Ready Buttons (only for Vinsta) */}
                    <View style={styles.actionButtonsContainer}>
                      <TouchableOpacity
                        style={styles.needMoreButton}
                        onPress={handleNeedMoreItem}
                      >
                        <Text style={styles.needMoreButtonText}>Need more time</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.itemReadyButton}
                        onPress={handleItemReady}  // This should call handleItemReady
                      >
                        <Text style={styles.itemReadyButtonText}>Item ready</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {/* Show "Order preparing within" only for Self delivery */}
                {selectedDelivery === 'self' && (
                  <View style={styles.centerStatus}>
                    <Text style={styles.centerStatusText}>
                      Order preparing within 20 : Min
                    </Text>
                  </View>
                )}

                {/* Show notification button only for Self delivery */}
                {selectedDelivery === 'self' && (
                  <TouchableOpacity
                    style={styles.notificationBox}
                    onPress={handleNotificationClick}
                    activeOpacity={0.7}
                  >
                    <Image
                      source={require('../../../assets/notification.png')}
                      style={styles.notificationIcon}
                    />
                    <Text style={styles.notificationBoxText}>
                      1 New order notification
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* FIRST MODAL - New Order Details */}
      <Modal
        visible={showNewOrderModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          console.log('Modal close requested');
          setShowNewOrderModal(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New order arriving</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => {
                  console.log('Close button pressed');
                  setShowNewOrderModal(false);
                }}
                activeOpacity={0.7}
              >
                <Image
                  source={require('../../../assets/close.png')}
                  style={styles.closeIcon}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.modalContent}>
              <View style={styles.orderIdContainer}>
                <Text style={styles.modalOrderId}>Id -: {newOrder.orderId}</Text>
                <TouchableOpacity onPress={copyOrderId} style={styles.copyIcon}>
                  <Image
                    source={require('../../../assets/copy.png')}
                    style={styles.copyIconImage}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.modalOrderTime}>{newOrder.time}</Text>

              {newOrder.items.map((item, index) => (
                <View key={index} style={styles.modalItemRow}>
                  <Image
                    source={item.image}
                    style={styles.modalFoodImg}
                  />
                  <View style={styles.modalItemLeft}>
                    <Text style={styles.modalItemName}>{item.name}</Text>
                    <Text style={styles.modalItemDesc}>{item.desc}</Text>
                  </View>
                  <Text style={styles.modalItemPrice}>{item.price}</Text>
                </View>
              ))}

              <View style={styles.modalTotalRow}>
                <Text style={styles.modalTotalLabel}>Total order</Text>
                <View style={styles.modalPaidBadge}>
                  <Text style={styles.modalPaidText}>{newOrder.paymentStatus}</Text>
                </View>
                <Text style={styles.modalTotalPrice}>{newOrder.total}</Text>
              </View>

              <View style={styles.customerInfo}>
                <View style={styles.customerRow}>
                  <View style={styles.customerLeft}>
                    <View style={styles.customerNameRow}>
                      <Image
                        source={require('../../../assets/user.png')}
                        style={styles.customerIcon}
                      />
                      <Text style={styles.customerName}>{newOrder.customerName}</Text>
                    </View>

                    <View style={styles.addressRow}>
                      <Image
                        source={require('../../../assets/address1.png')}
                        style={styles.locationIcon}
                      />
                      <Text style={styles.customerAddress} numberOfLines={2}>
                        {newOrder.address}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.viewMapSection}>
                    <TouchableOpacity style={styles.mapIconContainer}>
                      <Image
                        source={require('../../../assets/mapN.png')}
                        style={styles.mapIcon}
                      />
                    </TouchableOpacity>
                    <Text style={styles.viewMapText}>View Map</Text>
                  </View>
                </View>
              </View>

              <View style={styles.timeSetterContainer}>
                <Text style={styles.timeSetterLabel}>Set food preparation time</Text>
                <View style={styles.timeSetter}>
                  <TouchableOpacity
                    style={styles.timeBtn}
                    onPress={decreaseTime}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.timeBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.timeDisplay}>{preparationTime} mint</Text>
                  <TouchableOpacity
                    style={styles.timeBtn}
                    onPress={increaseTime}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.timeBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.rejectBtn}
                  onPress={handleReject}
                  activeOpacity={0.7}
                >
                  <Text style={styles.rejectBtnText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={handleAccept}
                  activeOpacity={0.7}
                >
                  <Text style={styles.acceptBtnText}>Accept within {formatTime(countdown)} min</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* SECOND MODAL - Delivery Preference (Separate Component) */}
      <DeliveryPreferenceModal
        key={modalKey}
        visible={showDeliveryModal}
        onClose={handleDeliveryClose}
        onSelect={handleDeliverySelect}
      />
      {/* Need More Time Modal */}
      <NeedMoreItemModal
        visible={showNeedMoreItemModal}
        onClose={() => setShowNeedMoreItemModal(false)}
        onNeedMoreTime={handleNeedMoreTime}
        onCancelOrder={handleCancelOrder}
      />

      {/* Item Ready Modal */}
      <ItemReadyComponent
        visible={showItemReadyModal}
        onClose={() => setShowItemReadyModal(false)}
        orderId="1223 689 0000" // Pass the actual order ID
        riderName={deliveryRider.name}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollContent: {
    paddingBottom: 40,
    paddingTop: Platform.OS === 'android' ? 20 : 0,
  },

  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 6,
  },
  tabBtn: { paddingVertical: 8, paddingHorizontal: 18, borderRadius: 10 },
  activeTab: { backgroundColor: '#E87C23' },
  tabText: { fontSize: 13, fontWeight: '600', color: '#555' },
  activeTabText: { color: '#fff' },

  ordersContainer: { padding: 16 },

  sectionHeading: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },

  emptyState: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyImg: { width: 160, height: 160, resizeMode: 'contain' },
  emptyTitle: { fontSize: 16, fontWeight: '700', marginTop: 12 },
  emptyDesc: {
    fontSize: 13,
    color: '#777',
    marginTop: 6,
    textAlign: 'center',
    paddingHorizontal: 40,
  },

  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  orderId: { fontWeight: '700', fontSize: 14 },
  time: { fontSize: 12, color: '#666' },

  badge: {
    backgroundColor: '#FFE8D6',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  badgeText: { color: '#E87C23', fontSize: 11, fontWeight: '600' },

  // Delivery Toggle Badge
  deliveryToggleBadge: {
    backgroundColor: '#CCFFCD',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
    minWidth: 90,
    alignItems: 'center',
  },
  deliveryToggleText: {
    color: '#000000',
    fontSize: 11,
    fontWeight: '600'
  },
  vinstaBadge: {
    backgroundColor: '#FFE8D6',
  },
  vinstaBadgeText: {
    color: '#E87C23',
    fontSize: 11,
    fontWeight: '600'
  },

  itemRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  foodImg: { width: 42, height: 42, borderRadius: 8, marginRight: 10 },
  itemName: { fontSize: 13, fontWeight: '600' },
  itemDesc: { fontSize: 11, color: '#777' },
  itemPrice: { fontWeight: '700', fontSize: 13 },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  totalLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  totalText: { fontSize: 13, fontWeight: '600' },
  totalPrice: { fontSize: 14, fontWeight: '700' },

  paymentDropdown: {
    borderWidth: 1,
    borderColor: '#E87C23',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  paymentText: { color: '#E87C23', fontSize: 12, fontWeight: '600' },

  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    alignItems: 'center',
  },
  deliveryLabel: { fontSize: 12, color: '#666' },

  // Delivery Method Badge
  deliveryMethodBadge: {
    backgroundColor: '#CCFFCD',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 100,
    alignItems: 'center',
  },
  deliveryMethodText: {
    color: '#000000',
    fontSize: 11,
    fontWeight: '600'
  },
  vinstaMethodBadge: {
    backgroundColor: '#FFE8D6',
  },
  vinstaMethodText: {
    color: '#E87C23',
    fontSize: 11,
    fontWeight: '600'
  },

  // Rider Section (only for Vinsta)
  riderSection: {
    marginTop: 16,
  },
  riderHeading: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  riderCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  riderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  riderImg: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  riderId: { fontSize: 12, color: '#666', marginBottom: 2 },
  riderName: { fontSize: 14, fontWeight: '600', color: '#333' },
  riderActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  riderCallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E87C23',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    justifyContent: 'center',
    minWidth: 60,
  },
  riderMessageButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E87C23',
    paddingHorizontal: 10,
  },
  riderCallIcon: {
    width: 14,
    height: 14,
    tintColor: '#fff',
    marginRight: 4,
  },
  riderMessageIcon: {
    width: 14,
    height: 14,
    tintColor: '#E87C23',
  },
  riderCallText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  // Action Buttons Container (only for Vinsta)
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  needMoreButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E87C23',
  },
  needMoreButtonText: {
    color: '#E87C23',
    fontSize: 14,
    fontWeight: '600',
  },
  itemReadyButton: {
    flex: 1,
    backgroundColor: '#E87C23',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  itemReadyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Center Status (only for Self delivery)
  centerStatus: {
    backgroundColor: '#E87C23',
    borderRadius: 10,
    paddingVertical: 10,
    marginTop: 16,
    alignItems: 'center',
  },
  centerStatusText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14
  },

  // Notification Box (only for Self delivery)
  notificationBox: {
    flexDirection: 'row',
    backgroundColor: '#E87C23',
    borderRadius: 10,
    paddingVertical: 12,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  notificationBoxText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14
  },
  notificationIcon: {
    width: 20,
    height: 20,
    tintColor: '#fff'
  },

  // Modal styles (same as before)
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    position: 'relative',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    flex: 1,
  },
  closeButton: {
    padding: 5,
    position: 'absolute',
    right: 0,
    top: -5,
  },
  closeIcon: {
    width: 24,
    height: 24,
    tintColor: '#666',
  },
  modalContent: {
    paddingVertical: 10,
  },
  orderIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  modalOrderId: {
    fontSize: 14,
    fontWeight: '700',
  },
  copyIcon: {
    marginLeft: 8,
  },
  copyIconImage: {
    width: 16,
    height: 16,
  },
  modalOrderTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 15,
  },
  modalItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
  },
  modalFoodImg: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  modalItemLeft: {
    flex: 1,
  },
  modalItemName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  modalItemDesc: {
    fontSize: 12,
    color: '#777',
  },
  modalItemPrice: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  modalTotalLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalPaidBadge: {
    backgroundColor: '#CCFFCD',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginHorizontal: 8,
  },
  modalPaidText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
  modalTotalPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  customerInfo: {
    marginTop: 20,
    backgroundColor: '#F8F9FA',
    padding: 15,
    borderRadius: 10,
  },
  customerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  customerLeft: {
    flex: 1,
    marginRight: 15,
  },
  customerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  customerIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  customerName: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    marginTop: 2,
  },
  customerAddress: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    flex: 1,
    flexWrap: 'wrap',
  },
  viewMapSection: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 0,
  },
  mapIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#E87C23',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  mapIcon: {
    width: 20,
    height: 20,
    tintColor: '#fff',
  },
  viewMapText: {
    color: '#E87C23',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  timeSetterContainer: {
    marginTop: 20,
  },
  timeSetterLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  timeSetter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    width: '100%',
  },
  timeBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E87C23',
  },
  timeBtnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E87C23',
  },
  timeDisplay: {
    fontSize: 18,
    fontWeight: '600',
    minWidth: 80,
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    gap: 10,
  },
  rejectBtn: {
    flex: 1,
    backgroundColor: '#FFE8E8',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  rejectBtnText: {
    color: '#FF6B6B',
    fontSize: 15,
    fontWeight: '600',
  },
  acceptBtn: {
    flex: 2,
    backgroundColor: '#E87C23',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  acceptBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});