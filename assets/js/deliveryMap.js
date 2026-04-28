/**
 * ============================================================
 * 🌸 LIORA DELIVERY TRACKING SYSTEM - deliveryMap.js 🌸
 * ============================================================
 * Advanced real-time delivery tracking with Leaflet.js
 * Features: Animated cute truck, route visualization, 
 * Beautiful ETA countdown, Iraq-focused map, dynamic status updates
 * ============================================================
 */

class LioraDeliveryTracker {
    constructor() {
        this.map = null;
        this.truckMarker = null;
        this.routeLine = null;
        this.destinationMarker = null;
        this.startMarker = null;
        this.animationInterval = null;
        this.countdownInterval = null;
        this.truckAnimationFrame = null;

        // Animation state
        this.truckProgress = 0;
        this.isDelivered = false;
        this.currentCityIndex = 2; // Start at Sulaymaniyah

        // Iraq cities coordinates (warehouse to customer)
        this.warehouseLocation = [33.3152, 44.3661]; // Baghdad
        this.currentLocation = [35.5575, 45.4350];   // Sulaymaniyah (current)
        this.destinationLocation = [36.1911, 44.0092]; // Erbil (destination)

        // Route waypoints (simulated path through Iraq)
        this.routeWaypoints = [
            [33.3152, 44.3661], // Baghdad (Start/Warehouse)
            [33.8980, 44.5760], // Baqubah
            [34.3929, 45.1310], // Khanaqin
            [35.5575, 45.4350], // Sulaymaniyah (Current)
            [36.1911, 44.0092]  // Erbil (Destination)
        ];

        // City names for display
        this.cityNames = ['Baghdad', 'Baqubah', 'Khanaqin', 'Sulaymaniyah', 'Erbil'];

        // Delivery data
        this.deliveryData = {
            orderId: 'LIO-784392',
            orderDate: 'March 27, 2026',
            currentStep: 2,
            totalSteps: 4,
            estimatedArrival: null,
            bouquet: 'Romantic Rose Bouquet',
            quantity: 2,
            total: 232,
            truckSpeed: 60,
            animationSpeed: 0.002
        };

        // Custom icons
        this.icons = {};

        this.init();
    }

    /**
     * Initialize the delivery tracker
     */
    init() {
        // Load order data from localStorage if available
        const order = JSON.parse(localStorage.getItem("liora_order"));
        if (order) {
            this.deliveryData.bouquet = order.name || this.deliveryData.bouquet;
            this.deliveryData.quantity = order.quantity || this.deliveryData.quantity;
            this.deliveryData.total = order.total || this.deliveryData.total;
        }

        this.initIcons();
        this.initMap();
        this.initRoute();
        this.initTruck();
        this.initMarkers();
        this.initProgressSteps();
        this.initCountdown();
        this.updateDeliveryInfo();
        this.initEventListeners();
        this.startTruckAnimation();
        this.animateProgressBar();
    }

    /**
     * Create custom SVG icons - Cute Floral Design
     */
    initIcons() {
        // 🚚 Cute Truck Icon with Flowers
        this.icons.truck = L.divIcon({
            className: 'custom-truck-icon',
            html: `
                <div class="truck-container" style="position: relative; width: 60px; height: 60px;">
                    <svg viewBox="0 0 80 80" style="width: 100%; height: 100%; filter: drop-shadow(0 4px 8px rgba(193,78,143,0.3));">
                        <defs>
                            <linearGradient id="truckBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#ff9ec4"/>
                                <stop offset="100%" style="stop-color:#e83e7c"/>
                            </linearGradient>
                            <linearGradient id="truckCabinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#ffb8d4"/>
                                <stop offset="100%" style="stop-color:#f06292"/>
                            </linearGradient>
                        </defs>
                        <!-- Truck Body -->
                        <rect x="8" y="22" width="44" height="32" rx="8" fill="url(#truckBodyGrad)"/>
                        <!-- Truck Cabin -->
                        <rect x="52" y="30" width="20" height="24" rx="6" fill="url(#truckCabinGrad)"/>
                        <!-- Window -->
                        <rect x="56" y="34" width="12" height="10" rx="3" fill="#b3e5fc" opacity="0.8"/>
                        <!-- Wheels -->
                        <circle cx="22" cy="58" r="7" fill="#4a1f2d"/>
                        <circle cx="62" cy="58" r="7" fill="#4a1f2d"/>
                        <circle cx="22" cy="58" r="4" fill="#fff"/>
                        <circle cx="62" cy="58" r="4" fill="#fff"/>
                        <!-- Flower decoration on truck -->
                        <text x="26" y="42" font-size="16" text-anchor="middle">🌸</text>
                        <!-- Headlight -->
                        <circle cx="72" cy="48" r="3" fill="#fff9c4" opacity="0.9"/>
                    </svg>
                    <div class="truck-pulse"></div>
                </div>
            `,
            iconSize: [60, 60],
            iconAnchor: [30, 30],
            popupAnchor: [0, -35]
        });

        // 🏠 Warehouse/Start icon - Cute Shop
        this.icons.warehouse = L.divIcon({
            className: 'custom-warehouse-icon',
            html: `
                <div class="warehouse-container" style="position: relative; width: 44px; height: 44px;">
                    <svg viewBox="0 0 44 44" style="width: 100%; height: 100%;">
                        <defs>
                            <linearGradient id="shopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#ffb8d4"/>
                                <stop offset="100%" style="stop-color:#f48fb1"/>
                            </linearGradient>
                        </defs>
                        <rect x="4" y="16" width="36" height="24" rx="4" fill="url(#shopGrad)"/>
                        <polygon points="2,16 22,4 42,16" fill="#ff9ec4"/>
                        <rect x="16" y="26" width="12" height="14" rx="2" fill="#fff"/>
                        <circle cx="22" cy="33" r="2" fill="#e83e7c"/>
                        <text x="34" y="14" font-size="12">🌷</text>
                    </svg>
                    <div class="location-pulse" style="position: absolute; top: 50%; left: 50%; width: 50px; height: 50px; background: rgba(255,158,196,0.3); border-radius: 50%; transform: translate(-50%,-50%); animation: pulse 2s ease infinite;"></div>
                </div>
            `,
            iconSize: [44, 44],
            iconAnchor: [22, 22],
            popupAnchor: [0, -25]
        });

        // 🏡 Destination/Home icon - Cute House with Heart
        this.icons.destination = L.divIcon({
            className: 'custom-destination-icon',
            html: `
                <div class="destination-container" style="position: relative; width: 48px; height: 48px;">
                    <svg viewBox="0 0 48 48" style="width: 100%; height: 100%;">
                        <defs>
                            <linearGradient id="destGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#e83e7c"/>
                                <stop offset="100%" style="stop-color:#c14e8f"/>
                            </linearGradient>
                        </defs>
                        <circle cx="24" cy="24" r="22" fill="url(#destGrad)" opacity="0.15"/>
                        <circle cx="24" cy="24" r="16" fill="url(#destGrad)" opacity="0.25"/>
                        <circle cx="24" cy="24" r="10" fill="url(#destGrad)"/>
                        <text x="24" y="30" font-size="14" text-anchor="middle" fill="white">🏠</text>
                    </svg>
                    <div class="destination-pulse" style="position: absolute; top: 50%; left: 50%; width: 55px; height: 55px; background: rgba(232,62,124,0.2); border-radius: 50%; transform: translate(-50%,-50%); animation: pulse 2s ease infinite;"></div>
                </div>
            `,
            iconSize: [48, 48],
            iconAnchor: [24, 24],
            popupAnchor: [0, -25]
        });

        // 📍 Current location pulse icon
        this.icons.current = L.divIcon({
            className: 'custom-current-icon',
            html: `
                <div class="current-container" style="position: relative; width: 60px; height: 60px;">
                    <div class="current-ring ring-1" style="position: absolute; border: 3px solid #e83e7c; border-radius: 50%; width: 40px; height: 40px; top: 10px; left: 10px; animation: ringPulse 2s ease infinite;"></div>
                    <div class="current-ring ring-2" style="position: absolute; border: 3px solid #e83e7c; border-radius: 50%; width: 60px; height: 60px; top: 0; left: 0; animation: ringPulse 2s ease infinite 1s;"></div>
                    <div class="current-dot" style="position: absolute; width: 18px; height: 18px; background: #e83e7c; border-radius: 50%; top: 21px; left: 21px; box-shadow: 0 0 15px rgba(232,62,124,0.6);"></div>
                </div>
            `,
            iconSize: [60, 60],
            iconAnchor: [30, 30]
        });
    }

    /**
     * Initialize Leaflet map focused on Iraq
     */
    initMap() {
        this.map = L.map('map', {
            center: [34.8, 44.8],
            zoom: 7,
            minZoom: 6,
            maxZoom: 12,
            zoomControl: true,
            attributionControl: true
        });

        // Add CartoDB light tiles for clean, cute look
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap &copy; CARTO',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(this.map);

        // Restrict panning to Iraq region
        const iraqBounds = L.latLngBounds(
            [29.0, 38.0], // Southwest
            [37.5, 48.5]  // Northeast
        );
        this.map.setMaxBounds(iraqBounds);
    }

    /**
     * Initialize the route line with cute styling
     */
    initRoute() {
        // Create smooth curved route using polyline
        this.routeLine = L.polyline(this.routeWaypoints, {
            color: '#e89bc2',
            weight: 6,
            opacity: 0.7,
            dashArray: '12, 8',
            lineCap: 'round',
            lineJoin: 'round'
        }).addTo(this.map);

        // Add animated dashed line effect
        this.animateRoute();
    }

    /**
     * Animate the route line (marching ants effect)
     */
    animateRoute() {
        let offset = 0;
        setInterval(() => {
            offset -= 2;
            if (this.routeLine) {
                this.routeLine.setStyle({ dashOffset: offset });
            }
        }, 50);
    }

    /**
     * Initialize cute truck marker
     */
    initTruck() {
        this.truckMarker = L.marker(this.currentLocation, {
            icon: this.icons.truck,
            zIndexOffset: 1000
        }).addTo(this.map);

        this.truckMarker.bindPopup(`
            <div style="text-align: center; padding: 8px;">
                <strong style="color: #c14e8f; font-size: 1.1rem;">🚚 Liora Delivery Truck</strong><br>
                <span style="color: #6d4a57;">Current: <strong>${this.cityNames[this.currentCityIndex]}</strong></span><br>
                <span style="color: #9c6f81; font-size: 0.9rem;">Speed: ${this.deliveryData.truckSpeed} km/h</span><br>
                <span style="color: #e83e7c; font-weight: 600;">Status: In Transit 💐</span>
            </div>
        `, {
            closeButton: false,
            className: 'custom-popup'
        });

        // Auto open popup after delay
        setTimeout(() => this.truckMarker.openPopup(), 1500);
    }

    /**
     * Initialize all markers
     */
    initMarkers() {
        // Warehouse marker (start)
        this.startMarker = L.marker(this.warehouseLocation, {
            icon: this.icons.warehouse
        }).addTo(this.map);

        this.startMarker.bindPopup(`
            <div style="text-align: center; padding: 8px;">
                <strong style="color: #c14e8f; font-size: 1.1rem;">🏭 Liora Warehouse</strong><br>
                <span style="color: #6d4a57;">Baghdad, Iraq</span><br>
                <span style="color: #9c6f81; font-size: 0.9rem;">Order packed with love 💝</span>
            </div>
        `, { className: 'custom-popup' });

        // Destination marker (end)
        this.destinationMarker = L.marker(this.destinationLocation, {
            icon: this.icons.destination
        }).addTo(this.map);

        this.destinationMarker.bindPopup(`
            <div style="text-align: center; padding: 8px;">
                <strong style="color: #c14e8f; font-size: 1.1rem;">🏠 Your Location</strong><br>
                <span style="color: #6d4a57;">Erbil, Iraq</span><br>
                <span style="color: #9c6f81; font-size: 0.9rem;">Delivery destination 🌸</span>
            </div>
        `, { className: 'custom-popup' });

        // Current location pulse
        this.currentPulseMarker = L.marker(this.currentLocation, {
            icon: this.icons.current,
            zIndexOffset: 500
        }).addTo(this.map);

        // Fit bounds to show entire route with padding
        const group = new L.featureGroup([
            this.startMarker,
            this.destinationMarker,
            this.truckMarker
        ]);
        this.map.fitBounds(group.getBounds().pad(0.25));
    }

    /**
     * Initialize progress steps
     */
    initProgressSteps() {
        this.updateProgressSteps();
    }

    /**
     * Update progress steps visual
     */
    updateProgressSteps() {
        const steps = document.querySelectorAll('.progress-steps .step');
        steps.forEach((step, index) => {
            step.classList.remove('active', 'completed');

            if (index < this.deliveryData.currentStep) {
                step.classList.add('completed');
                step.querySelector('.step-circle').textContent = '✓';
            } else if (index === this.deliveryData.currentStep) {
                step.classList.add('active');
                step.querySelector('.step-circle').textContent = (index + 1).toString();
            } else {
                step.querySelector('.step-circle').textContent = (index + 1).toString();
            }
        });

        // Update progress bar
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            const percentage = ((this.deliveryData.currentStep) / (this.deliveryData.totalSteps - 1)) * 100;
            setTimeout(() => {
                progressFill.style.width = percentage + '%';
            }, 500);
        }
    }

    /**
     * Initialize countdown timer - calculates time left to arrival
     */
    initCountdown() {
        // Set ETA to 4 hours from now (simulated delivery time)
        const now = new Date();
        this.deliveryData.estimatedArrival = new Date(now.getTime() + (4 * 60 * 60 * 1000) + (35 * 60 * 1000));

        this.updateCountdown();
        this.countdownInterval = setInterval(() => this.updateCountdown(), 1000);
    }

    /**
     * Update countdown display with hours, minutes, seconds
     */
    updateCountdown() {
        const now = new Date();
        const diff = this.deliveryData.estimatedArrival - now;

        if (diff <= 0) {
            this.updateDeliveryStatus('Delivered');
            clearInterval(this.countdownInterval);
            return;
        }

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        // Update countdown numbers
        const hoursEl = document.getElementById('countdown-hours');
        const minutesEl = document.getElementById('countdown-minutes');
        const secondsEl = document.getElementById('countdown-seconds');

        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

        // Update ETA text with cute message
        const etaText = document.getElementById('etaText');
        if (etaText) {
            let message = '';
            if (hours > 0) {
                message = `🌸 Arriving in ${hours}h ${minutes}m ${seconds}s 💐`;
            } else if (minutes > 0) {
                message = `🌸 Almost there! ${minutes}m ${seconds}s left 💐`;
            } else {
                message = `🌸 Just ${seconds} seconds away! 💐`;
            }
            etaText.textContent = message;
        }

        // Update delivery info panel
        this.updateDeliveryInfo();
    }

    /**
     * Update delivery info cards
     */
    updateDeliveryInfo() {
        const now = new Date();
        const arrival = new Date(this.deliveryData.estimatedArrival);
        const diff = arrival - now;

        const hours = Math.max(0, Math.floor(diff / (1000 * 60 * 60)));
        const minutes = Math.max(0, Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));

        const currentLocationEl = document.getElementById("current-location");
        const estimatedTimeEl = document.getElementById("estimated-time");
        const bouquetInfoEl = document.getElementById("bouquet-info");
        const orderTotalEl = document.getElementById("order-total");

        if (currentLocationEl) {
            currentLocationEl.textContent = `Truck is near ${this.cityNames[this.currentCityIndex]} 🚚`;
        }

        if (estimatedTimeEl) {
            if (this.isDelivered) {
                estimatedTimeEl.textContent = "✅ Delivered! Enjoy your flowers! 🌸";
                estimatedTimeEl.style.color = "#4caf50";
            } else {
                estimatedTimeEl.textContent = `⏰ Arriving in ${hours}h ${minutes}m`;
            }
        }

        if (bouquetInfoEl) {
            bouquetInfoEl.innerHTML = `
                <strong style="color: #4a1f2d;">${this.deliveryData.bouquet}</strong> 
                <span style="color: #9c6f81;">× ${this.deliveryData.quantity}</span>
            `;
        }

        if (orderTotalEl) {
            orderTotalEl.textContent = `Total: $${this.deliveryData.total} 💝`;
        }
    }

    /**
     * Animate progress bar on load
     */
    animateProgressBar() {
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            // Start at 0 and animate to current progress
            progressFill.style.width = '0%';
            setTimeout(() => {
                const targetWidth = ((this.deliveryData.currentStep) / (this.deliveryData.totalSteps - 1)) * 100;
                progressFill.style.width = targetWidth + '%';
            }, 300);
        }
    }

    /**
     * Start truck animation (smooth movement along route)
     */
    startTruckAnimation() {
        let currentWaypointIndex = 2; // Start from Sulaymaniyah
        const targetWaypointIndex = 4; // Destination: Erbil
        let stepProgress = 0;
        const stepSize = 0.008; // Movement speed

        this.animationInterval = setInterval(() => {
            if (this.isDelivered) {
                clearInterval(this.animationInterval);
                return;
            }

            if (currentWaypointIndex >= targetWaypointIndex) {
                // Reached destination
                this.isDelivered = true;
                this.deliveryData.currentStep = 3;
                this.updateProgressSteps();
                this.updateDeliveryStatus('Delivered');
                clearInterval(this.animationInterval);
                return;
            }

            // Get current and next waypoints
            const current = this.routeWaypoints[currentWaypointIndex];
            const next = this.routeWaypoints[currentWaypointIndex + 1];

            // Interpolate position
            stepProgress += stepSize;

            if (stepProgress >= 1) {
                // Move to next waypoint
                stepProgress = 0;
                currentWaypointIndex++;
                this.currentCityIndex = currentWaypointIndex;

                // Update current step when reaching new city
                if (currentWaypointIndex === 3) {
                    this.deliveryData.currentStep = 2; // In Transit
                }
                this.updateProgressSteps();
                this.updateDeliveryInfo();

                // Show notification for new location
                if (currentWaypointIndex < this.cityNames.length) {
                    this.showNotification(`🚚 Truck reached ${this.cityNames[currentWaypointIndex]}!`, 'info');
                }
            }

            // Calculate new position
            const newLat = current[0] + (next[0] - current[0]) * stepProgress;
            const newLng = current[1] + (next[1] - current[1]) * stepProgress;

            this.currentLocation = [newLat, newLng];

            // Update truck position
            if (this.truckMarker) {
                this.truckMarker.setLatLng(this.currentLocation);
            }
            if (this.currentPulseMarker) {
                this.currentPulseMarker.setLatLng(this.currentLocation);
            }

        }, 2000); // Update every 2 seconds for smooth animation
    }

    /**
     * Calculate distance between two points (haversine formula)
     */
    calculateDistance(point1, point2) {
        const R = 6371; // Earth's radius in km
        const dLat = this.toRad(point2[0] - point1[0]);
        const dLon = this.toRad(point2[1] - point1[1]);
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRad(point1[0])) * Math.cos(this.toRad(point2[0])) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    toRad(deg) {
        return deg * (Math.PI / 180);
    }

    /**
     * Update delivery status
     */
    updateDeliveryStatus(status) {
        const etaHeader = document.querySelector('.eta-header');
        if (etaHeader) {
            if (status === 'Delivered') {
                etaHeader.innerHTML = `
                    <span style="font-size: 2rem;">🎉</span>
                    Your Flowers Have Been Delivered!
                    <span style="font-size: 2rem;">🌸</span>
                `;
                etaHeader.style.color = '#4caf50';
            }
        }

        if (status === 'Delivered') {
            // Update countdown to show delivered
            const countdownContainer = document.getElementById('deliveryCountdown');
            if (countdownContainer) {
                countdownContainer.innerHTML = `
                    <div style="font-size: 3rem; margin: 1rem 0;">🌸✅🌷</div>
                    <div style="color: #4caf50; font-weight: 700; font-size: 1.2rem;">Successfully Delivered!</div>
                `;
            }

            // Update ETA text
            const etaText = document.getElementById('etaText');
            if (etaText) {
                etaText.textContent = "💝 Thank you for choosing Liora! Enjoy your beautiful flowers! 💝";
                etaText.style.color = '#4caf50';
            }

            // Show delivered notification
            this.showNotification('🎉 Your flowers have been delivered! Enjoy! 🌸', 'success');

            // Change truck icon to delivered state
            if (this.truckMarker) {
                this.truckMarker.setPopupContent(`
                    <div style="text-align: center; padding: 8px;">
                        <strong style="color: #4caf50; font-size: 1.1rem;">✅ Delivered!</strong><br>
                        <span style="color: #6d4a57;">Your flowers are here! 🌸</span><br>
                        <span style="color: #9c6f81; font-size: 0.9rem;">Thank you for choosing Liora 💝</span>
                    </div>
                `);
            }

            // Update info cards
            this.updateDeliveryInfo();
        }
    }

    /**
     * Show notification toast
     */
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.delivery-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `delivery-notification ${type}`;

        const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';

        notification.innerHTML = `
            <span style="font-size: 1.5rem;">${icon}</span>
            <span style="color: #4a1f2d; font-weight: 500;">${message}</span>
        `;

        document.body.appendChild(notification);

        // Trigger animation
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });

        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 400);
        }, 4000);
    }

    /**
     * Initialize event listeners
     */
    initEventListeners() {
        // Refresh button
        const refreshBtn = document.getElementById('refreshTracking');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                refreshBtn.classList.add('spinning');
                this.showNotification('🔄 Refreshing tracking data...', 'info');

                setTimeout(() => {
                    refreshBtn.classList.remove('spinning');
                    this.showNotification('✅ Tracking data updated!', 'success');

                    // Recenter map
                    if (this.map && this.truckMarker) {
                        this.map.flyTo(this.truckMarker.getLatLng(), 9, {
                            duration: 1.5,
                            easeLinearity: 0.25
                        });
                    }
                }, 1500);
            });
        }

        // Recenter map button
        const recenterBtn = document.getElementById('recenterMap');
        if (recenterBtn) {
            recenterBtn.addEventListener('click', () => {
                if (this.map && this.truckMarker) {
                    this.map.flyTo(this.truckMarker.getLatLng(), 9, {
                        duration: 1.5,
                        easeLinearity: 0.25
                    });
                    this.showNotification('📍 Map centered on truck location', 'info');
                }
            });
        }
    }

    /**
     * Destroy the tracker (cleanup)
     */
    destroy() {
        if (this.animationInterval) clearInterval(this.animationInterval);
        if (this.countdownInterval) clearInterval(this.countdownInterval);
        if (this.map) this.map.remove();
    }
}

// ============================================================
// 🌸 INITIALIZATION 🌸
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the delivery tracker
    window.lioraTracker = new LioraDeliveryTracker();

    console.log('%c🌸 Liora Delivery Tracker Initialized 🌸', 'color: #e83e7c; font-size: 16px; font-weight: bold;');
    console.log('%cOrder: LIO-784392 | Status: In Transit 💐', 'color: #c14e8f; font-size: 13px;');
});

// Handle page visibility changes (pause/resume animation)
document.addEventListener('visibilitychange', () => {
    if (window.lioraTracker) {
        if (document.hidden) {
            console.log('💤 Tracking paused (tab inactive)');
        } else {
            console.log('👀 Tracking resumed');
        }
    }
});