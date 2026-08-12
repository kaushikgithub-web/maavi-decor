@{
  # Sources are chosen for EDGE CONTRAST, not for looking nice on a shelf: the
  # keyer flood-fills from the border, so a white object on a white sweep gets
  # eaten along with the background. Dark ceramics, terracotta and greenery on a
  # plain white sweep survive cleanly.
  #
  # These land in app/assets/studio as JPEGs (the catalogue photograph) and are
  # keyed into app/assets/cutouts as PNGs (the carousel face). Both are used.
  Dest  = 'app\assets\studio'
  Items = @(
    @{ File = 'palm-pot';   Id = 7193660 }
    @{ File = 'fig-pot';    Id = 8333307 }
    @{ File = 'pilea';      Id = 9540852 }
    @{ File = 'succulent';  Id = 5579164 }
    @{ File = 'houseplant'; Id = 2266851 }
    @{ File = 'lamp-geo';   Id = 8263851 }
    @{ File = 'vase-black'; Id = 8100353 }
    @{ File = 'vase-dried'; Id = 7170467 }
  )
}
