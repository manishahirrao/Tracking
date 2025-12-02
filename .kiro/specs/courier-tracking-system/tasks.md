# Implementation Plan

- [x] 1. Set up project structure and development environment




  - Initialize Node.js/TypeScript project with proper configuration
  - Set up PostgreSQL database with Docker Compose
  - Configure Redis for caching
  - Install and configure testing frameworks (Jest, fast-check, Supertest)
  - Set up ESLint, Prettier, and TypeScript strict mode
  - Create directory structure for services, models, routes, and tests
  - _Requirements: All_




- [ ] 2. Implement core data models and database schema
  - Create database migration scripts for all tables (packages, tracking_events, users, subscriptions, audit_logs)
  - Define TypeScript interfaces and types for all data models
  - Implement database connection and query utilities
  - _Requirements: 1.1, 4.1, 5.1, 6.4_

- [x] 3. Implement Package model and repository



  - Create Package model with validation methods
  - Implement PackageRepository with CRUD operations
  - Add tracking number generation and validation utilities
  - _Requirements: 1.1, 1.2, 4.3_

- [x] 3.1 Write property test for valid tracking number retrieval


  - **Property 1: Valid tracking number retrieval**
  - **Validates: Requirements 1.1**

- [x] 3.2 Write property test for invalid tracking number error handling

  - **Property 2: Invalid tracking number error handling**
  - **Validates: Requirements 1.2, 4.4**

- [x] 4. Implement TrackingEvent model and repository



  - Create TrackingEvent model with location and status handling
  - Implement TrackingEventRepository with query methods
  - Add methods for retrieving events by package and date range
  - _Requirements: 1.4, 4.1, 4.5_

- [x] 4.1 Write property test for tracking history chronological ordering


  - **Property 4: Tracking history chronological ordering**
  - **Validates: Requirements 1.4, 11.5**

- [x] 4.2 Write property test for scan event completeness

  - **Property 12: Scan event completeness**
  - **Validates: Requirements 4.1**

- [x] 4.3 Write property test for sequential scan independence

  - **Property 14: Sequential scan independence**
  - **Validates: Requirements 4.5**

- [x] 5. Implement TrackingService with core business logic



  - Create TrackingService class with package query methods
  - Implement single and multiple tracking number lookup
  - Add Redis caching for frequently accessed packages
  - Implement cache invalidation on status updates
  - _Requirements: 1.1, 1.2, 1.3, 2.1, 2.2_

- [x] 5.1 Write property test for package display completeness


  - **Property 3: Package display completeness**
  - **Validates: Requirements 1.3**

- [x] 5.2 Write property test for multiple tracking number processing

  - **Property 5: Multiple tracking number processing**
  - **Validates: Requirements 2.1**

- [x] 5.3 Write property test for mixed valid/invalid tracking number partitioning

  - **Property 6: Mixed valid/invalid tracking number partitioning**
  - **Validates: Requirements 2.2**

- [x] 5.4 Write property test for batch result completeness

  - **Property 7: Batch result completeness**
  - **Validates: Requirements 2.3**

- [ ] 6. Implement scan and status update functionality
  - Add methods to TrackingService for recording scans
  - Implement package status update with validation
  - Add scan validation to ensure tracking numbers exist
  - Create tracking event on each scan
  - _Requirements: 4.1, 4.3, 4.4, 4.5_

- [ ] 6.1 Write property test for scan validation
  - **Property 13: Scan validation for existing packages**
  - **Validates: Requirements 4.3**

- [ ] 7. Implement delivery and proof of delivery functionality
  - Create ProofOfDelivery model and repository
  - Add delivery confirmation methods to TrackingService
  - Implement validation for required delivery fields
  - Add support for signature and photo attachments
  - Implement failed delivery attempt recording with reason codes
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 7.1 Write property test for delivery mandatory fields
  - **Property 15: Delivery requires mandatory fields**
  - **Validates: Requirements 5.1**

- [ ] 7.2 Write property test for proof of delivery attachment support
  - **Property 16: Proof of delivery attachment support**
  - **Validates: Requirements 5.2**

- [ ] 7.3 Write property test for delivery status transition
  - **Property 17: Delivery status transition with proof availability**
  - **Validates: Requirements 5.3**

- [ ] 7.4 Write property test for failed delivery reason requirement
  - **Property 18: Failed delivery requires reason**
  - **Validates: Requirements 5.4**

- [ ] 7.5 Write property test for delivery validation completeness
  - **Property 19: Delivery validation completeness**
  - **Validates: Requirements 5.5**

- [ ] 8. Implement NotificationService
  - Create NotificationSubscription model and repository
  - Implement email notification using nodemailer
  - Implement SMS notification using Twilio
  - Add subscription management (subscribe/unsubscribe)
  - Implement notification triggering on status changes
  - Add notification queue for async processing
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [ ] 8.1 Write property test for notification subscription round-trip
  - **Property 8: Notification subscription round-trip**
  - **Validates: Requirements 3.1**

- [ ] 8.2 Write property test for status change notification trigger
  - **Property 9: Status change notification trigger**
  - **Validates: Requirements 3.2, 3.3**

- [ ] 8.3 Write property test for exception notification with details
  - **Property 10: Exception notification with details**
  - **Validates: Requirements 3.4**

- [ ] 8.4 Write property test for unsubscribe functionality
  - **Property 11: Unsubscribe removes active subscription**
  - **Validates: Requirements 3.5**

- [ ] 9. Implement delivery estimate calculation
  - Create DeliveryEstimateService with estimation algorithms
  - Implement calculation considering location, service type, and historical data
  - Add estimate update logic for delays
  - Implement narrower time windows for out-for-delivery status
  - Store estimate history for tracking changes
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [ ] 9.1 Write property test for in-transit delivery estimates
  - **Property 26: In-transit packages have delivery estimates**
  - **Validates: Requirements 8.1**

- [ ] 9.2 Write property test for estimate factor consideration
  - **Property 27: Delivery estimate considers all factors**
  - **Validates: Requirements 8.2**

- [ ] 9.3 Write property test for delay estimate updates
  - **Property 28: Delays update estimates with reasons**
  - **Validates: Requirements 8.3**

- [ ] 9.4 Write property test for out-for-delivery time window
  - **Property 29: Out-for-delivery has narrower time window**
  - **Validates: Requirements 8.4**

- [ ] 9.5 Write property test for estimate history preservation
  - **Property 30: Estimate history preservation**
  - **Validates: Requirements 8.5**

- [ ] 10. Implement authentication and authorization
  - Create User model and repository
  - Implement JWT token generation and validation
  - Add refresh token rotation logic
  - Implement role-based access control middleware
  - Add API key authentication for external integrations
  - _Requirements: 6.1, 10.2_

- [ ] 10.1 Write property test for admin authentication and authorization
  - **Property 20: Admin authentication and authorization**
  - **Validates: Requirements 6.1, 10.2**

- [ ] 11. Implement admin functionality
  - Create admin search with multiple criteria (tracking number, customer name, date range)
  - Implement tracking event CRUD operations for admins
  - Create AuditLog model and repository
  - Add audit logging for all admin operations
  - _Requirements: 6.2, 6.3, 6.4, 6.5_

- [ ] 11.1 Write property test for multi-criteria package search
  - **Property 21: Multi-criteria package search**
  - **Validates: Requirements 6.2**

- [ ] 11.2 Write property test for admin view event completeness
  - **Property 22: Admin view event completeness**
  - **Validates: Requirements 6.3**

- [ ] 11.3 Write property test for admin operations audit logging
  - **Property 23: Admin operations create audit logs**
  - **Validates: Requirements 6.4, 6.5**

- [ ] 12. Implement map and location features
  - Add methods to generate map data from tracking events
  - Implement location marker generation for all scan points
  - Add destination marker to map data
  - Create utility functions for coordinate validation
  - _Requirements: 7.1, 7.2, 7.4, 7.5_

- [ ] 12.1 Write property test for map data scan point inclusion
  - **Property 24: Map data includes all scan points**
  - **Validates: Requirements 7.1, 7.2**

- [ ] 12.2 Write property test for destination marker inclusion
  - **Property 25: Map includes destination marker**
  - **Validates: Requirements 7.5**

- [ ] 13. Implement exception handling
  - Add exception type enumeration and validation
  - Implement exception recording in tracking events
  - Add methods to retrieve and display exceptions
  - Implement recommended actions for each exception type
  - Add facility information for held packages
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [ ] 13.1 Write property test for exception display completeness
  - **Property 34: Exception display completeness**
  - **Validates: Requirements 11.1**

- [ ] 13.2 Write property test for exception recommended actions
  - **Property 35: Exceptions include recommended actions**
  - **Validates: Requirements 11.2**

- [ ] 13.3 Write property test for action-required contact information
  - **Property 36: Action-required includes contact information**
  - **Validates: Requirements 11.3**

- [ ] 13.4 Write property test for held package facility details
  - **Property 37: Held packages show facility details**
  - **Validates: Requirements 11.4**

- [ ] 14. Implement AnalyticsService
  - Create AnalyticsService with metric calculation methods
  - Implement on-time delivery rate calculation
  - Implement average transit time calculation
  - Add filtering by date range, service type, and region
  - Implement anomaly detection for scan points
  - Add report generation in CSV and PDF formats
  - _Requirements: 12.1, 12.2, 12.3, 12.4_

- [ ] 14.1 Write property test for analytics metrics calculation
  - **Property 38: Analytics metrics calculation**
  - **Validates: Requirements 12.1**

- [ ] 14.2 Write property test for analytics filtering correctness
  - **Property 39: Analytics filtering correctness**
  - **Validates: Requirements 12.2**

- [ ] 14.3 Write property test for report export format validity
  - **Property 40: Report export format validity**
  - **Validates: Requirements 12.3**

- [ ] 14.4 Write property test for anomaly detection
  - **Property 41: Anomaly detection in scan points**
  - **Validates: Requirements 12.4**

- [x] 15. Implement public API endpoints



  - Create Express router for public tracking endpoints
  - Implement POST /api/tracking/query for single/multiple tracking
  - Implement GET /api/tracking/:trackingNumber for package details
  - Implement GET /api/tracking/:trackingNumber/history for tracking history
  - Implement POST /api/notifications/subscribe for notification subscription
  - Implement DELETE /api/notifications/unsubscribe/:id for unsubscribe
  - Add request validation middleware
  - Add rate limiting middleware
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 3.1, 3.5, 10.3, 10.4, 10.5_

- [x] 15.1 Write property test for API JSON response validity


  - **Property 31: API responses are valid JSON**
  - **Validates: Requirements 10.3**

- [x] 15.2 Write property test for rate limiting enforcement

  - **Property 32: Rate limiting enforcement**
  - **Validates: Requirements 10.4**

- [x] 15.3 Write property test for API error status codes

  - **Property 33: API errors return proper status codes**
  - **Validates: Requirements 10.5**

- [ ] 16. Implement agent API endpoints
  - Create Express router for agent endpoints
  - Implement POST /api/agent/scan for package scanning
  - Implement POST /api/agent/delivery for delivery recording
  - Implement PUT /api/agent/status for status updates
  - Implement POST /api/agent/exception for exception recording
  - Add agent authentication middleware
  - Add file upload handling for proof of delivery images
  - _Requirements: 4.1, 4.3, 4.4, 5.1, 5.2, 5.3, 5.4_

- [ ] 17. Implement admin API endpoints
  - Create Express router for admin endpoints
  - Implement GET /api/admin/packages for package search
  - Implement PUT /api/admin/events/:id for event editing
  - Implement POST /api/admin/events for event creation
  - Implement DELETE /api/admin/events/:id for event deletion
  - Implement GET /api/admin/analytics for analytics data
  - Implement POST /api/admin/reports for report generation
  - Add admin authentication and authorization middleware
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 12.1, 12.2, 12.3_

- [ ] 18. Checkpoint - Ensure all backend tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 19. Set up React frontend project
  - Initialize React project with TypeScript and Vite
  - Configure TailwindCSS for styling
  - Set up React Query for data fetching
  - Install Leaflet for map functionality
  - Create component directory structure
  - Set up routing with React Router
  - _Requirements: 1.1, 7.1, 9.1_

- [ ] 20. Implement TrackingInput component
  - Create input form for single/multiple tracking numbers
  - Add tracking number format validation
  - Implement barcode scanning for mobile devices
  - Add loading states and error handling
  - _Requirements: 1.1, 1.2, 2.1, 9.5_

- [ ] 21. Implement TrackingResults component
  - Create package status display with all required fields
  - Implement expandable tracking history timeline
  - Add delivery estimate display
  - Highlight exceptions and alerts
  - Implement responsive design for mobile
  - _Requirements: 1.3, 1.4, 2.3, 2.4, 8.1, 9.1_

- [ ] 22. Implement TrackingMap component
  - Integrate Leaflet map library
  - Display scan point markers from tracking events
  - Show package route between locations
  - Add destination marker
  - Implement marker click to show event details
  - Make map responsive for mobile devices
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 9.3_

- [ ] 23. Implement NotificationSubscription component
  - Create email/SMS input form
  - Add contact information validation
  - Implement subscription submission
  - Add unsubscribe functionality
  - Display subscription status
  - _Requirements: 3.1, 3.5_

- [ ] 24. Implement exception and alert display
  - Create ExceptionAlert component for displaying exceptions
  - Show exception type, description, and timestamp
  - Display recommended actions for each exception
  - Show facility details for held packages
  - Highlight packages requiring customer action
  - _Requirements: 11.1, 11.2, 11.3, 11.4_

- [ ] 25. Implement AgentScanner component
  - Create barcode scanning interface
  - Add manual tracking number entry
  - Implement status selection dropdown
  - Add location capture functionality
  - Implement proof of delivery image upload
  - Add delivery/exception recording forms
  - _Requirements: 4.1, 5.1, 5.2, 5.4_

- [ ] 26. Implement AdminDashboard component
  - Create package search interface with multiple criteria
  - Display search results in table format
  - Implement tracking event editing interface
  - Add audit log display
  - Create analytics visualization with charts
  - Implement report generation and download
  - _Requirements: 6.2, 6.3, 6.4, 12.1, 12.2, 12.3_

- [ ] 27. Implement authentication UI
  - Create login page with email/password form
  - Implement JWT token storage and refresh
  - Add protected route wrapper for admin/agent pages
  - Implement logout functionality
  - Add role-based UI element visibility
  - _Requirements: 6.1, 10.2_

- [ ] 28. Implement API client and error handling
  - Create API client with axios or fetch
  - Add request/response interceptors for authentication
  - Implement error handling and user-friendly error messages
  - Add retry logic for failed requests
  - Implement loading states throughout the application
  - _Requirements: 10.3, 10.5_

- [ ] 29. Implement responsive mobile design
  - Ensure all components are mobile-responsive
  - Optimize touch interactions for mobile
  - Implement collapsible sections for mobile views
  - Test on various screen sizes
  - Add mobile-specific optimizations
  - _Requirements: 9.1, 9.2, 9.3, 9.4_

- [ ] 30. Final checkpoint - Ensure all tests pass and application works end-to-end
  - Ensure all tests pass, ask the user if questions arise.
