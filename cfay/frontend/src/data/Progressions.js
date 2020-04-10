export default {
  root: {
    name: 'Calisthenics Exercise Progressions',
    root: true,
    children: [
      {
        name: 'Horizontal Pull',
        pathRoot: true,
        dataPath: 'hpull',
        children: null,
      },
      {
        name: 'Vertical Pull',
        pathRoot: true,
        dataPath: 'vpull',
        children: null,
      },
      {
        name: 'Vertical Push & Pull',
        pathRoot: true,
        dataPath: 'vpp',
        children: null,
      },
      {
        name: 'Vertical Push',
        pathRoot: true,
        dataPath: 'vpush',
        children: null,
      },
      {
        name: 'Horizontal Push',
        pathRoot: true,
        dataPath: 'hpush',
        children: null,
      },
      {
        name: 'Core',
        pathRoot: true,
        dataPath: 'core',
        children: null,
      },
      {
        name: 'Legs',
        pathRoot: true,
        dataPath: 'legs',
        children: null,
      },
    ],
  },
  hpull: {
    name: 'Horizontal Pull',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'German Hang',
        difficulty: 'beginner',
        description: 'An example description for the skill template',
        otherNames: ['Alias 1', ' Alias 2'],
        musclesUsed: [
          'Biceps',
          'Bicep femoris',
          'Deltoid',
          'Gluteus maximus',
          'Latissimus dorsi',
          'Soleus',
          'Supraspinatus',
          'Trapezius',
          'Tibials anterior',
          'Lateralis',
          'Wrist extensors',
        ],
        associatedInjuries: [
          'Torn ligaments/ tendons in arms',
          'Wrist injury',
          'Shoulder injury',
          'Elbow injury',
        ],
        videoURL: 'https://www.youtube.com/embed/mNBYfyEbCeA',
        children: [
          {
            name: 'Skin the Cat',
            milestone: true,
            difficulty: 'beginner',
            children: [
              {
                name: 'Tuck Back Lever',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Adv Tuck Back Lever',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Straddle Back Lever',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'One leg Back Lever',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Back Lever',
                                milestone: true,
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'BL Pullout',
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'German Hang Pullout',
                                        difficulty: 'advanced',
                                        children: [
                                          {
                                            name: 'Bent Arm Pull up to BL',
                                            difficulty: 'advanced',
                                            children: [
                                              {
                                                name: 'Handstand Lower to BL',
                                                milestone: true,
                                                difficulty: 'advanced',
                                                children: null,
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'L-Hang',
        difficulty: 'beginner',
        children: [
          {
            name: 'Skin the Cat',
            difficulty: 'beginner',
            children: [
              {
                name: 'Tuck Front Lever',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Adv Tuck Front Lever',
                    difficulty: 'intermediate',
                    children: [
                      {
                        name: 'Straddle Front Lever',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'One leg Front Lever',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Front Lever',
                                milestone: true,
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Front Lever to Inverted',
                                    difficulty: 'advanced',
                                    children: [
                                      {
                                        name: 'Hanging Pull FL to Inverted',
                                        difficulty: 'advanced',
                                        children: [
                                          {
                                            name: '360 Pull',
                                            milestone: true,
                                            difficulty: 'advanced',
                                            children: null,
                                          },
                                          {
                                            name: 'Circle Front Lever',
                                            difficulty: 'advanced',
                                            children: null,
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Vertical Row',
        difficulty: 'beginner',
        children: [
          {
            name: 'Incline Row',
            difficulty: 'beginner',
            children: [
              {
                name: 'Row',
                milestone: true,
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Wide Row',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Archer Row',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Tuck FL Row',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Adv FL Row',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Straddle FL Row',
                                    difficulty: 'advanced',
                                    children: [
                                      {
                                        name: 'FL Row',
                                        difficulty: 'advanced',
                                        children: null,
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            name: 'Straddle One Arm',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'One Arm Row',
                                milestone: true,
                                difficulty: 'intermediate',
                                children: null,
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  vpull: {
    name: 'Vertical Pull',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'Scapular Shrug',
        difficulty: 'beginner',
        children: [
          {
            name: 'Arch Hang',
            difficulty: 'beginner',
            children: [
              {
                name: 'Pull Up Negative',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Pull Up',
                    milestone: true,
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'L-sit Pull Up',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Wide Pull Up',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Wide L-Pull Up',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Typewriter Pull Up',
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'Archer Pull Up',
                                        difficulty: 'intermediate',
                                        children: [
                                          {
                                            name: 'One Arm Pull Up Negative',
                                            difficulty: 'intermediate',
                                            children: [
                                              {
                                                name: 'One Arm Pull Up',
                                                milestone: true,
                                                difficulty: 'advanced',
                                                children: null,
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                          {
                            name: 'Pull Over',
                            difficulty: 'intermediate',
                            children: null,
                          },
                          {
                            name: 'Kipping Pull Up',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Chest to Bar PU',
                                difficulty: 'beginner',

                                children: [
                                  {
                                    name: 'Muscle Up Neg',
                                    difficulty: 'beginner',

                                    children: [
                                      {
                                        name: 'Kipping Muscle Up',
                                        difficulty: 'beginner',

                                        children: [
                                          {
                                            name: 'Muscle Up',
                                            milestone: true,
                                            difficulty: 'intermediate',
                                            children: [
                                              {
                                                name: 'Wide Muscle Up',
                                                difficulty: 'intermediate',
                                                children: [
                                                  {
                                                    name: 'Strict Bar Muscle Up',
                                                    difficulty: 'intermediate',
                                                    children: [
                                                      {
                                                        name: 'L-sit Muscle Up',
                                                        difficulty: 'intermediate',
                                                        children: [
                                                          {
                                                            name: 'OA Straight MU',
                                                            milestone: true,
                                                            difficulty: 'advanced',
                                                            children: null,
                                                          },
                                                        ],
                                                      },
                                                    ],
                                                  },
                                                ],
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  vpp: {
    name: 'Vertical Push & Pull',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'Side Plank',
        difficulty: 'beginner',
        children: [
          {
            name: 'Tuck flag',
            difficulty: 'intermediate',
            children: [
              {
                name: 'Adv Tuck Flag',
                difficulty: 'intermediate',
                children: [
                  {
                    name: 'Straddle Flag',
                    difficulty: 'intermediate',
                    children: [
                      {
                        name: 'Human Flag',
                        milestone: true,
                        difficulty: 'beginner',
                        children: null,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  vpush: {
    name: 'Vertical Push',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'Foot Sup L-Sit',
        difficulty: 'beginner',
        children: [
          {
            name: 'One Leg L-sit',
            difficulty: 'beginner',
            children: [
              {
                name: 'Tuck L-sit',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'OL Bent L-sit',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'L-sit',
                        milestone: true,
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Straddle L-sit',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'RTO L-sit',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: '45° V-sit',
                                    milestone: true,
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: '75° V-sit',
                                        difficulty: 'intermediate',
                                        children: [
                                          {
                                            name: '100° V-sit (I-sit)',
                                            difficulty: 'intermediate',
                                            children: [
                                              {
                                                name: '120° V-sit',
                                                difficulty: 'advanced',
                                                children: [
                                                  {
                                                    name: '140° V-sit',
                                                    difficulty: 'advanced',
                                                    children: [
                                                      {
                                                        name: '155° V-sit',
                                                        difficulty: 'advanced',
                                                        children: [
                                                          {
                                                            name: '170° V-sit',
                                                            difficulty: 'advanced',
                                                            children: [
                                                              {
                                                                name: 'Manna',
                                                                milestone: true,
                                                                difficulty: 'advanced',
                                                                children: null,
                                                              },
                                                            ],
                                                          },
                                                        ],
                                                      },
                                                    ],
                                                  },
                                                ],
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Reverse Plank',
        difficulty: 'beginner',
        children: [
          {
            name: 'Shoulder Bridge',
            difficulty: 'beginner',
            children: [
              {
                name: 'Table Bridge',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Angled Bridge',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Head Bridge',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Bridge',
                            milestone: true,
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Decline Bridge',
                                difficulty: 'beginner',
                                children: [
                                  {
                                    name: 'One Leg Bridge',
                                    difficulty: 'beginner',
                                    children: [
                                      {
                                        name: 'Decline OL Bridge',
                                        difficulty: 'beginner',
                                        children: [
                                          {
                                            name: 'OA Head Bridge',
                                            difficulty: 'intermediate',
                                            children: [
                                              {
                                                name: 'One Arm Bridge',
                                                milestone: true,
                                                difficulty: 'intermediate',
                                                children: null,
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Wall Plank',
        difficulty: 'beginner',
        children: [
          {
            name: 'Wall HeS',
            difficulty: 'beginner',
            children: [
              {
                name: 'Wall HS',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Handstand',
                    milestone: true,
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Ring Shoulder Stand',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'Ring Handstand',
                            milestone: true,
                            difficulty: 'intermediate',
                            children: null,
                          },
                        ],
                      },
                      {
                        name: 'Progression',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'One Arm Handstand',
                            milestone: true,
                            difficulty: 'advanced',
                            children: null,
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Wall HeS PU Neg',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Wall HeS PU',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Wall HS PU',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'HeS PU',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Handstand PU',
                                    milestone: true,
                                    difficulty: 'intermediate',
                                    children: null,
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Support Hold',
        difficulty: 'beginner',
        children: [
          {
            name: 'Dip Neg',
            difficulty: 'beginner',
            children: [
              {
                name: 'Dip',
                milestone: true,
                difficulty: 'beginner',
                children: [
                  {
                    name: 'L-sit Dip',
                    difficulty: 'beginner',
                    children: null,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Ring Support Hold',
        difficulty: 'beginner',
        children: [
          {
            name: 'RTO Support Hold',
            difficulty: 'beginner',
            children: [
              {
                name: 'Ring Dip Neg',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Ring Dip',
                    milestone: true,
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'RTO Dip',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Bulgarian Dip',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Ring L-sit Dip',
                                milestone: true,
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Ring Wide Dip',
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'RTO 45° Dip',
                                        difficulty: 'intermediate',
                                        children: [
                                          {
                                            name: 'RTO 90° DIP',
                                            difficulty: 'advanced',
                                            children: null,
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  hpush: {
    name: 'Horizontal Push',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'Incline Push Up',
        difficulty: 'beginner',
        children: [
          {
            name: 'Push Up',
            milestone: true,
            difficulty: 'beginner',
            children: [
              {
                name: 'Diamond Push Up',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'PP Push Up',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Pike Push Up',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Decline Pike Push Up',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Archer Push Up',
                                difficulty: 'beginner',
                                children: [
                                  {
                                    name: 'Incline OA PU',
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'Straddle OA PU',
                                        difficulty: 'intermediate',
                                        children: [
                                          {
                                            name: 'Ring Str OA PU',
                                            difficulty: 'intermediate',
                                            children: [
                                              {
                                                name: 'OA PU',
                                                milestone: true,
                                                difficulty: 'intermediate',
                                                children: [
                                                  {
                                                    name: 'Ring OA PU',
                                                    milestone: true,
                                                    difficulty: 'advanced',
                                                    children: null,
                                                  },
                                                ],
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Ring Wide PU',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Ring PU',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'RTO PU',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'RTO Archer Push Up',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'RTO PP PU',
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'RTO Maltese PU',
                                        difficulty: 'advanced',
                                        children: [
                                          {
                                            name: 'Ring Wall PP PU',
                                            difficulty: 'advanced',
                                            children: [
                                              {
                                                name: 'Wall PP PU',
                                                difficulty: 'advanced',
                                                children: [
                                                  {
                                                    name: 'Wall Maltese PU',
                                                    difficulty: 'advanced',
                                                    children: [
                                                      {
                                                        name: 'Ring Wall Maltese PU',
                                                        milestone: true,
                                                        difficulty: 'elite',
                                                        children: null,
                                                      },
                                                    ],
                                                  },
                                                ],
                                              },
                                            ],
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },

      {
        name: 'Planche Lean',
        difficulty: 'beginner',
        children: [
          {
            name: 'Frog Stand',
            milestone: true,
            difficulty: 'beginner',
            children: [
              {
                name: 'Straight Arm Frog Stand',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Tuck Planche',
                    difficulty: 'intermediate',
                    children: [
                      {
                        name: 'Adv Tuck Planche',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'Str Planche',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'One Leg Planche',
                                difficulty: 'advanced',
                                children: [
                                  {
                                    name: 'Planche',
                                    milestone: true,
                                    difficulty: 'advanced',
                                    children: [
                                      {
                                        name: 'Maltese',
                                        milestone: true,
                                        difficulty: 'elite',
                                        children: null,
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                      {
                        name: 'Tuck PL PU',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'Adv Tuck PL PU',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Str PL PU',
                                milestone: true,
                                difficulty: 'advanced',
                                children: [
                                  {
                                    name: 'Planche Push Up',
                                    milestone: true,
                                    difficulty: 'elite',
                                    children: null,
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Straddle Elbow Lever',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Elbow Lever',
                        milestone: true,
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Ring Elbow Lever',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'OA Str Elbow Lever',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'OA Elbow Lever',
                                    milestone: true,
                                    difficulty: 'intermediate',
                                    children: null,
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  core: {
    name: 'Core',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'Hollow Hold',
        difficulty: 'beginner',
        children: [
          {
            name: 'Tuck Up Crunch',
            difficulty: 'beginner',
            children: [
              {
                name: 'Seated Pike Leg Lift',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Tuck Dragon Flag Neg',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Adv Tuck Dragon Flag',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Str Dragon Flag',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Dragon Flag',
                                milestone: true,
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Ankle Weight Dragon Flag',
                                    difficulty: 'advanced',
                                    children: [
                                      {
                                        name: 'One Arm Dragon Flag',
                                        milestone: true,
                                        difficulty: 'advanced',
                                        children: null,
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Handing Knees to Chest',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Hanging Leg Raise T2B',
                        milestone: true,
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Ankle Weight HLR T2B',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'OA HLR T2B',
                                difficulty: 'beginner',
                                children: null,
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'Banded Pallof Press',
        difficulty: 'beginner',
        children: [
          {
            name: 'Ring Pallof Press',
            difficulty: 'beginner',
            children: null,
          },
        ],
      },
      {
        name: 'Rev Hyperextension',
        difficulty: 'beginner',
        children: [
          {
            name: 'Hyperextension',
            difficulty: 'beginner',
            children: [
              {
                name: 'Arch Body Hold',
                difficulty: 'beginner',
                children: null,
              },
            ],
          },
        ],
      },
      {
        name: 'Plank',
        difficulty: 'beginner',
        children: [
          {
            name: 'One Arm Plank',
            difficulty: 'beginner',
            children: [
              {
                name: 'OA OL Plank',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Ring Ab Rollout',
                    difficulty: 'intermediate',
                    children: [
                      {
                        name: 'Knees Ab Wheel',
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'Straight Leg Ab Wheel Ramp',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Straight Leg Ab Wheel Neg',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'Straight Leg Ab Wheel',
                                    milestone: true,
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'Weighted Ab Wheel',
                                        difficulty: 'advanced',
                                        children: [
                                          {
                                            name: 'One Arm Ab Wheel',
                                            milestone: true,
                                            difficulty: 'advanced',
                                            children: null,
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  legs: {
    name: 'Legs',
    pathRoot: true,
    dataPath: 'root',
    children: [
      {
        name: 'Assisted Squat',
        difficulty: 'beginner',
        children: [
          {
            name: 'Parallel Squat',
            difficulty: 'beginner',
            children: [
              {
                name: 'Full Squat',
                milestone: true,
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Cossack Squat',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Partial Pistol Squat',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Assisted Pistol Squat',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Pistol Squat',
                                milestone: true,
                                children: [
                                  {
                                    name: 'Natural OL Press',
                                    milestone: true,
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'Weighted Pistol Squat',
                                        difficulty: 'intermediate',
                                        children: [
                                          {
                                            name: 'Elevated Friction Pistol Squat',
                                            difficulty: 'advanced',
                                            children: null,
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                  {
                    name: 'Split Squat',
                    difficulty: 'beginner',
                    children: [
                      {
                        name: 'Bulgarian Split Squat',
                        difficulty: 'beginner',
                        children: [
                          {
                            name: 'Step Up',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Deep Step Up',
                                difficulty: 'beginner',
                                children: null,
                              },
                            ],
                          },
                          {
                            name: 'Beginner Shrimp Squat',
                            difficulty: 'beginner',
                            children: [
                              {
                                name: 'Intermediate Shrimp Squat',
                                difficulty: 'beginner',
                                children: [
                                  {
                                    name: 'Adv Shrimp Squat',
                                    milestone: true,
                                    difficulty: 'intermediate',
                                    children: [
                                      {
                                        name: 'Two Hand Shrimp Squat',
                                        difficulty: 'intermediate',
                                        children: [
                                          {
                                            name: 'Elevated 2H Shrimp Squat',
                                            difficulty: 'intermediate',
                                            children: null,
                                          },
                                        ],
                                      },
                                    ],
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        name: 'One leg deadlift',
        difficulty: 'beginner',
        children: [
          {
            name: '90 Hip NC',
            difficulty: 'beginner',
            children: [
              {
                name: '45 Hip NC',
                difficulty: 'beginner',
                children: [
                  {
                    name: 'Nordic Curl Negative',
                    difficulty: 'intermediate',
                    children: [
                      {
                        name: 'Nordic Curl',
                        milestone: true,
                        difficulty: 'intermediate',
                        children: [
                          {
                            name: 'Nordic Curl Arms Overhead',
                            difficulty: 'intermediate',
                            children: [
                              {
                                name: 'Tuck One Leg Nordic Curl',
                                difficulty: 'intermediate',
                                children: [
                                  {
                                    name: 'One Leg Nordic Curl',
                                    milestone: true,
                                    difficulty: 'advanced',
                                    children: null,
                                  },
                                ],
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
};
