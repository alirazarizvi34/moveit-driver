export const AppConstants = {
  activeOpacity: 0.8,
  expiryTimeDuration: 30,
  earningExpiryTimeDuration: 2000,
  playStoreLink:
      'https://play.google.com/store/apps/details?id=com.moveitdriver',
  avatarImage: 'https://www.pngarts.com/files/6/User-Avatar-in-Suit-PNG.png',
  vehicleType: [
    {value: 'Medium', id: 1, label: 'Medium'},
    {value: 'Small', id: 2, label: 'Small'},
    {value: 'Large', id: 3, label: 'Large'},
  ],
  settledPayments: [
    {
      date: '19/04/2022  -  09:30 pm',
      value: '1000',
      type: 'reward',
    },
    {
      date: '20/04/2022  -  10:30 pm',
      value: '2000',
      type: 'reciept',
    },
    {
      date: '21/04/2022  -  11:30 pm',
      value: '3000',
      type: 'topup',
    },
    {
      date: '22/04/2022  -  12:30 pm',
      value: '4000',
      type: 'deduction',
    },
  ],
  interViewTiming: [
    {text: '11:00 am - 12:00 pm', selected: false},
    {text: '12:00 am - 1:00 pm', selected: false},
    {text: '1:00 am - 2:00 pm', selected: false},
    {text: '2:00 am - 3:00 pm', selected: false},
    {text: '3:00 am - 4:00 pm', selected: false},
    {text: '4:00 am - 5:00 pm', selected: false},
    {text: '5:00 am - 6:00 pm', selected: false},
  ],
  rideDetails: [
    {
      id: 1075,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Friday / Sep,01,2023',
      markers: [
        {
          title:
            'Standard Chartered, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.780001420573182,
          lon: 67.05594101920724,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '41, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.79680284040105,
          lon: 67.07226729020476,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '1.41 Km',
        labour_amount: 700.0,
        total_amount: 1839.49,
      },
    },
    {
      id: 1072,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Friday / Sep,01,2023',
      markers: [
        {
          title:
            'Standard Chartered, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.780063833808377,
          lon: 67.05584244802594,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
          lat: 24.793242035272268,
          lon: 67.06867279484868,
          neighborhood: 'DHA Phase 6',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '1 Km',
        labour_amount: 0.0,
        total_amount: 1029.86,
      },
    },
    {
      id: 1044,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 2,
      ride_date: 'Thursday / Aug,31,2023',
      markers: [
        {
          title:
            'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
          lat: 24.779987722343606,
          lon: 67.05607010051608,
          neighborhood: 'DHA Phase 6',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.790590616331222,
          lon: 67.06627590581775,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
        {
          title:
            'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.802379880267374,
          lon: 67.07761595025659,
          neighborhood: 'DHA Phase 2 Extention',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '6.1 Km',
        labour_amount: 700.0,
        total_amount: 2808.34,
      },
    },
    {
      id: 1031,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Thursday / Aug,31,2023',
      markers: [
        {
          title:
            'Cafe Jeddah, Phase 6, Muslim Commercial Street 2, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.78013322795271,
          lon: 67.05579919740558,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '96, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.784928120701686,
          lon: 67.0606674067676,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '0.35 Km',
        labour_amount: 0.0,
        total_amount: 901.65,
      },
    },
    {
      id: 1029,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Thursday / Aug,31,2023',
      markers: [
        {
          title:
            'Cafe Jeddah, Phase 6, Muslim Commercial Street 2, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.780134141167295,
          lon: 67.05579919740558,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '125A, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.785728367581704,
          lon: 67.061683293432,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '0.65 Km',
        labour_amount: 0.0,
        total_amount: 965.76,
      },
    },
    {
      id: 1028,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Thursday / Aug,31,2023',
      markers: [
        {
          title:
            'Standard Chartered, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.780130792713795,
          lon: 67.05580623820424,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '65, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.793597542083454,
          lon: 67.06910898908973,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '1.15 Km',
        labour_amount: 700.0,
        total_amount: 1788.82,
      },
    },
    {
      id: 1027,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Thursday / Aug,31,2023',
      markers: [
        {
          title:
            'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
          lat: 24.77999137520618,
          lon: 67.05610731616616,
          neighborhood: 'DHA Phase 6',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            'KADIRO WALI 01, Port Qasim Road, Bin Qasim Town, Karachi Division, Sindh, Pakistan',
          lat: 24.76585495537072,
          lon: 67.36561277881265,
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '22.65 Km',
        labour_amount: 0.0,
        total_amount: 5508.12,
      },
    },
    {
      id: 1026,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Thursday / Aug,31,2023',
      markers: [
        {
          title:
            'Standard Chartered, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.78012713985533,
          lon: 67.05580623820424,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '95, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.78946288623942,
          lon: 67.06522112712264,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '0.8 Km',
        labour_amount: 0.0,
        total_amount: 993.67,
      },
    },
    {
      id: 1016,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Wednesday / Aug,30,2023',
      markers: [
        {
          title:
            'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
          lat: 24.78304756587866,
          lon: 67.05890351906419,
          neighborhood: 'DHA Phase 6',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '113, 29th Street, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.78900996503376,
          lon: 67.05704307183623,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali Haider',
      },
      invoice: {
        mean_km: '0.75 Km',
        labour_amount: 700.0,
        total_amount: 1703.0,
      },
    },
    {
      id: 1009,
      journey_status: 'completed',
      vehicle_type: 'small',
      dropoff_count: 1,
      ride_date: 'Friday / Aug,25,2023',
      markers: [
        {
          title:
            'Standard Chartered, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.780120900620943,
          lon: 67.05585770308971,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'p',
        },
        {
          title:
            '140, 34th Street, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
          lat: 24.784699065748228,
          lon: 67.05470602959394,
          neighborhood: 'DHA Phase 6',
          city: 'Karachi Division',
          state: 'Sindh',
          map_type: 'Nominatim OSM',
          type: 'd',
        },
      ],
      driver: {
        name: 'Ali',
      },
      invoice: {
        mean_km: '5.04 Km',
        labour_amount: 700.0,
        total_amount: 1757.8,
      },
    },
  ],
  myEarningsData: [
    {
      amountRecieved: '50,000',
      totalMoves: '15',
      myEarnings: '50,000',
      moveitShare: '200',
      moveDate: 'Wednesday / Sep,04,2022',
      rideData: {
        id: 1044,
        journey_status: 'completed',
        vehicle_type: 'small',
        dropoff_count: 2,
        ride_date: 'Thursday / Aug,31,2023',
        markers: [
          {
            title:
              'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
            lat: 24.779987722343606,
            lon: 67.05607010051608,
            neighborhood: 'DHA Phase 6',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'p',
          },
          {
            title:
              '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.790590616331222,
            lon: 67.06627590581775,
            neighborhood: 'DHA Phase 6',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
          {
            title:
              'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.802379880267374,
            lon: 67.07761595025659,
            neighborhood: 'DHA Phase 2 Extention',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
        ],
        driver: {
          name: 'Ali',
        },
        invoice: {
          mean_km: '6.1 Km',
          labour_amount: 700.0,
          total_amount: 2808.34,
        },
      },
    },
    {
      amountRecieved: '50,000',
      totalMoves: '15',
      myEarnings: '50,000',
      moveitShare: '200',
      moveDate: 'Wednesday / Sep,04,2022',
      rideData: {
        id: 1044,
        journey_status: 'completed',
        vehicle_type: 'small',
        dropoff_count: 2,
        ride_date: 'Thursday / Aug,31,2023',
        markers: [
          {
            title:
              'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
            lat: 24.779987722343606,
            lon: 67.05607010051608,
            neighborhood: 'DHA Phase 6',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'p',
          },
          {
            title:
              '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.790590616331222,
            lon: 67.06627590581775,
            neighborhood: 'DHA Phase 6',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
          {
            title:
              'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.802379880267374,
            lon: 67.07761595025659,
            neighborhood: 'DHA Phase 2 Extention',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
        ],
        driver: {
          name: 'Ali',
        },
        invoice: {
          mean_km: '6.1 Km',
          labour_amount: 700.0,
          total_amount: 2808.34,
        },
      },
    },
    {
      amountRecieved: '50,000',
      totalMoves: '15',
      myEarnings: '50,000',
      moveitShare: '200',
      moveDate: 'Wednesday / Sep,04,2022',
      rideData: {
        id: 1044,
        journey_status: 'completed',
        vehicle_type: 'small',
        dropoff_count: 2,
        ride_date: 'Thursday / Aug,31,2023',
        markers: [
          {
            title:
              'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
            lat: 24.779987722343606,
            lon: 67.05607010051608,
            neighborhood: 'DHA Phase 6',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'p',
          },
          {
            title:
              '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.790590616331222,
            lon: 67.06627590581775,
            neighborhood: 'DHA Phase 6',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
          {
            title:
              'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.802379880267374,
            lon: 67.07761595025659,
            neighborhood: 'DHA Phase 2 Extention',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
        ],
        driver: {
          name: 'Ali',
        },
        invoice: {
          mean_km: '6.1 Km',
          labour_amount: 700.0,
          total_amount: 2808.34,
        },
      },
    },
    {
      amountRecieved: '50,000',
      totalMoves: '15',
      myEarnings: '50,000',
      moveitShare: '200',
      moveDate: 'Wednesday / Sep,04,2022',
      rideData: {
        id: 1044,
        journey_status: 'completed',
        vehicle_type: 'small',
        dropoff_count: 2,
        ride_date: 'Thursday / Aug,31,2023',
        markers: [
          {
            title:
              'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
            lat: 24.779987722343606,
            lon: 67.05607010051608,
            neighborhood: 'DHA Phase 6',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'p',
          },
          {
            title:
              '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.790590616331222,
            lon: 67.06627590581775,
            neighborhood: 'DHA Phase 6',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
          {
            title:
              'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.802379880267374,
            lon: 67.07761595025659,
            neighborhood: 'DHA Phase 2 Extention',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
        ],
        driver: {
          name: 'Ali',
        },
        invoice: {
          mean_km: '6.1 Km',
          labour_amount: 700.0,
          total_amount: 2808.34,
        },
      },
    },
    {
      amountRecieved: '50,000',
      totalMoves: '15',
      myEarnings: '50,000',
      moveitShare: '200',
      moveDate: 'Wednesday / Sep,04,2022',
      rideData: {
        id: 1044,
        journey_status: 'completed',
        vehicle_type: 'small',
        dropoff_count: 2,
        ride_date: 'Thursday / Aug,31,2023',
        markers: [
          {
            title:
              'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
            lat: 24.779987722343606,
            lon: 67.05607010051608,
            neighborhood: 'DHA Phase 6',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'p',
          },
          {
            title:
              '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.790590616331222,
            lon: 67.06627590581775,
            neighborhood: 'DHA Phase 6',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
          {
            title:
              'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.802379880267374,
            lon: 67.07761595025659,
            neighborhood: 'DHA Phase 2 Extention',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
        ],
        driver: {
          name: 'Ali',
        },
        invoice: {
          mean_km: '6.1 Km',
          labour_amount: 700.0,
          total_amount: 2808.34,
        },
      },
    },
    {
      amountRecieved: '50,000',
      totalMoves: '15',
      myEarnings: '50,000',
      moveitShare: '200',
      moveDate: 'Wednesday / Sep,04,2022',
      rideData: {
        id: 1044,
        journey_status: 'completed',
        vehicle_type: 'small',
        dropoff_count: 2,
        ride_date: 'Thursday / Aug,31,2023',
        markers: [
          {
            title:
              'Khayaban-e-Ittehad, DHA Phase 6, Defence, Sindh, 74500, Pakistan',
            lat: 24.779987722343606,
            lon: 67.05607010051608,
            neighborhood: 'DHA Phase 6',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'p',
          },
          {
            title:
              '89, Khayaban-e-Ittehad, DHA Phase 6, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.790590616331222,
            lon: 67.06627590581775,
            neighborhood: 'DHA Phase 6',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
          {
            title:
              'Masjid Ayesha, Khayaban e Ittehad, DHA Phase 2 Extention, Karachi Division, Sindh, 74500, Pakistan',
            lat: 24.802379880267374,
            lon: 67.07761595025659,
            neighborhood: 'DHA Phase 2 Extention',
            city: 'Karachi Division',
            state: 'Sindh',
            map_type: 'Nominatim OSM',
            type: 'd',
          },
        ],
        driver: {
          name: 'Ali',
        },
        invoice: {
          mean_km: '6.1 Km',
          labour_amount: 700.0,
          total_amount: 2808.34,
        },
      },
    },
  ],

  calendarLocale: {
    monthNames: [
      'January, ',
      'February, ',
      'March, ',
      'April',
      'May, ',
      'June, ',
      'July, ',
      'August, ',
      'September, ',
      'October, ',
      'November, ',
      'December, ',
    ],
    monthNamesShort: [
      'Jan.',
      'Feb.',
      'Mar.',
      'Apr.',
      'May',
      'Jun.',
      'Jul.',
      'Aug.',
      'Sep.',
      'Oct.',
      'Nov.',
      'Dec.',
    ],
    dayNames: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    dayNamesShort: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    today: 'Today',
  },
  UpdateMessage: `We’ve updated new features and fixed some bugs to make your journey and experience smoother.`,
  updateText: 'Update',
  MoveIt: 'Moveit',
  updateNow: 'Update Now',
  toastMessages: {
    accountDeleteMessage: 'Account will be deleted with in 15 days',
  },
};
