import mergeWith from "lodash/mergeWith";
import {
  ProjectConfig,
  ProjectSpecificConfig,
} from "../../../model/ProjectConfig";
import { kunstenaarsbrievenConfig } from "../../kunstenaarsbrieven/config";
import { Persons } from "../Persons";
// import { Artworks } from "../artworks/Artworks";
import { Bibliography } from "../Bibliography";
import { Header } from "../Header";
import { SearchItem } from "../SearchItem";
import { MetadataPanel } from "../MetadataPanel";
import { SearchInfoPage } from "../SearchInfoPage";
import { TextPanels } from "../TextPanels";
import { PanelTemplates } from "../../../components/Detail/PanelTemplates";
import { EntitySummaryDetails } from "../annotation/EntitySummaryDetails";
import { replaceArrays } from "../../default/config/replaceArrays";
import { dutchMechteldVanGelreLabels } from "./dutchMechteldVanGelreLabels";
import { mechteldvangelreLetterIdFormat } from "../utils/letterIdFormat";
import { mechteldPageLabelFormat } from "../utils/mechteldPageLabelFormat";
import {
  person,
  reference,
} from "../../kunstenaarsbrieven/annotation/ProjectAnnotationModel";
import { Any } from "../../../utils/Any";
import { Locations } from "../Locations";
import { buildNavLink } from "../utils/buildNavLink";
import { Organisations } from "../Organisations";
import { ASC, DESC } from "../../../model/Search";

export const mechteldvangelreConfig: ProjectConfig = mergeWith(
  {},
  kunstenaarsbrievenConfig,
  {
    id: "mechteldvangelre",
    broccoliUrl: "http://localhost:8082",
    siteTitle: "Mechteld van Gelre Letters",

    elasticIndexName: "mechteldvangelre",
    initialDateFrom: "1364-01-01",
    initialDateTo: "1384-12-31",
    headerColor: "bg-[#dddddd] text-black border-b border-neutral-400",
    headerTitle: "Mechteld van Gelre Letters",
    showArtworksTab: false,
    personsUrl:
      "http://localhost:8040/files/mechteldvangelre/apparatus/bio-entities.json",
    biblUrl: {
      nl: "http://localhost:8040/files/mechteldvangelre/apparatus/bibliografie.html",
    },
    menuUrl: "http://localhost:8040/files/mechteldvangelre/menu/menu.json",
    letterIdUrl: "http://localhost:8040/files/mechteldvangelre/letter-ids.json",
    locationUrl:
      "http://localhost:8040/files/mechteldvangelre/apparatus/place-entities.json",
    organisationUrl:
      "http://localhost:8040/files/mechteldvangelre/apparatus/org-entities.json",
    letterIdFormat: mechteldvangelreLetterIdFormat,
    // homeUrl: `http://localhost:${
    //   nginxPortVangogh ?? "8040"
    // }/files/vangogh/home/home.html`,
    components: {
      Header,
      SearchItem,
      // MetadataPanel is too project-specific to make generic
      MetadataPanel,
      // SearchInfoPage is too project-specific to make generic
      SearchInfoPage,
      EntitySummaryDetails,
    },
    defaultKeywordAggsToRender: [
      "type",
      "persons",
      "recipient",
      "sender",
      "location",
      "institution",
    ],
    detailPanels: [
      {
        name: "facs",
        visible: true,
        disabled: false,
        region: "left",
        size: "minmax(300px, 650fr)",
        panel: PanelTemplates.facsPanel,
      },
      {
        name: "text.orig",
        visible: true,
        disabled: false,
        region: "main",
        size: "minmax(300px, 750fr)",
        panel: TextPanels.origTextPanel,
      },
      {
        name: "text.trans",
        visible: true,
        disabled: false,
        region: "main",
        size: "minmax(300px, 750fr)",
        panel: TextPanels.transTextPanel,
      },
      {
        name: "metadata",
        visible: true,
        disabled: false,
        region: "right",
        size: "minmax(300px, 400fr)",
        panel: PanelTemplates.metadataPanel,
      },
    ],
    overrideDefaultAggs: [
      {
        facetName: "persons",
        order: "keyAsc",
        size: 9999,
      },
      {
        facetName: "artworksNL",
        size: 9999,
      },
      {
        facetName: "artworksEN",
        size: 9999,
      },
      {
        facetName: "file",
        order: "keyAsc",
        size: 9999,
      },
      {
        facetName: "period",
        order: "keyAsc",
        size: 9999,
      },
    ],
    viewsToSearchIn: [
      "letterOriginalText",
      "letterRegestText",
      "letterNotesText",
      "introText",
    ],
    searchSorting: [
      { name: "Briefnummer (oplopend)", value: `file-${ASC}` },
      { name: "Briefnummer (aflopend)", value: `file-${DESC}` },
    ],
    allPossibleTextPanels: [
      "text",
      "textNotes",
      "regest",
      "publication",
      "seclit",
      "transcrSource",
    ],
    selectedLanguage: "nl",
    languages: [{ code: "nl", labels: dutchMechteldVanGelreLabels }],
    routes: [
      {
        path: "persons",
        element: <Persons />,
      },
      // {
      //   path: "artworks",
      //   element: <Artworks />,
      // },
      {
        path: "bibliography",
        element: <Bibliography />,
      },
      {
        path: "locations",
        element: <Locations />,
      },
      {
        path: "organisations",
        element: <Organisations />,
      },
    ],
    zoomToAnnoOnFacsimile: true,
    // TODO: how to test this?
    showAnnosOnFacsimile: true,
    showFacsimilePrevNextScanButtonsButtons: true,
    pageLabelFormat: mechteldPageLabelFormat,
    annoToEntityCategory: {
      [person]: "PER",
      [reference.toLowerCase()]: "REF",
      PER: "PER",
      location: "LOC",
      org: "ORG",
    } as Any,
    buildNavLink: buildNavLink,
  } as ProjectSpecificConfig,
  replaceArrays,
);
